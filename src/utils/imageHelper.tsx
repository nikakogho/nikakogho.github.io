// The local preview can display new Obsidian embeds before Cloudinary sync.
const projectAssets=import.meta.glob<string>('/vaults/Projects/**/images/**/*.{png,jpg,jpeg,webp,gif,svg,avif}',{query:'?url',import:'default',eager:true})
const localProjects=new Map(Object.entries(projectAssets).map(([key,url])=>[key.split('/').pop()!.toLowerCase(),url]))
const imageProvider = import.meta.env.VITE_IMAGE_PROVIDER?.toLowerCase();
const cloudinaryCloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const cloudinaryTransformations = import.meta.env.VITE_CLOUDINARY_TRANSFORMATIONS || 'f_auto,q_auto'; // Default transformations
const s3UrlPrefix = import.meta.env.VITE_S3_URL_PREFIX;

/**
 * Generates the appropriate URL for an image based on the configured provider.
 * Assumes the 'imagePath' is the relative path used in Markdown,
 * which should correspond to the public ID in Cloudinary or the key in S3.
 * Example: "Neuroscience/assets/neuron.jpg"
 */
export function getImageUrl(imagePath: string, vaultId: string): string {
    if (/^(?:https?:|data:|blob:)/i.test(imagePath)) {
        return imagePath;
    }

    // Basic cleanup: remove leading slash if present
    const cleanImagePath = imagePath
        .replace(/^<|>$/g, '')
        .replace(/^\.\//, '')
        .replace(/^\//, '');
    if (vaultId === 'projects' && typeof location !== 'undefined' && ['localhost','127.0.0.1','[::1]'].includes(location.hostname)) {
        const file = cleanImagePath.split('/').pop()!.split(/[?#]/)[0];
        let name = file;
        try { name = decodeURIComponent(file); } catch { /* literal percent in filename */ }
        const local = localProjects.get(name.toLowerCase());
        if (local) return local;
    }
    if (imageProvider === 'cloudinary') {
        if (!cloudinaryCloudName) {
            console.warn("VITE_CLOUDINARY_CLOUD_NAME is not set.");
            return cleanImagePath; // Fallback or return placeholder
        }
        
        // The uploader stores every vault image in a flat, lowercase namespace.
        // Resolve path-based Obsidian references to that same canonical key without
        // requiring the source Markdown to be rewritten.
        const imagePathWithoutQuery = cleanImagePath.split(/[?#]/, 1)[0].replace(/\\/g, '/');
        const encodedImageName = imagePathWithoutQuery.split('/').pop() || imagePathWithoutQuery;
        let imageName = encodedImageName;
        try {
            imageName = decodeURIComponent(encodedImageName);
        } catch {
            // Keep the original text when a filename contains a stray percent sign.
        }
        const publicIdPlusVault = `${vaultId.toLowerCase()}/images/${encodeURIComponent(imageName.toLowerCase())}`;

        //console.log('Resolved image path to Cloudinary:', publicIdPlusVault); // Debugging

        return `https://res.cloudinary.com/${cloudinaryCloudName}/image/upload/${cloudinaryTransformations}/${publicIdPlusVault}`;

    } else if (imageProvider === 's3') {
        if (!s3UrlPrefix) {
            console.warn("VITE_S3_URL_PREFIX is not set.");
            return cleanImagePath; // Fallback
        }
        // Construct S3 URL. Assumes S3 keys match the imagePath directly.
        // S3 doesn't do on-the-fly transforms via URL params like Cloudinary unless using CloudFront/Lambda@Edge.
         // Ensure no double slashes
         const prefix = s3UrlPrefix.endsWith('/') ? s3UrlPrefix : `${s3UrlPrefix}/`;
         // S3 keys are typically URL-safe, but full encoding might be safer depending on characters
         const encodedImagePath = cleanImagePath.split('/').map(encodeURIComponent).join('/');

        //console.log('Resolved image path to S3:', encodedImagePath); // Debugging
        return `${prefix}${encodedImagePath}`;

    } else {
        // Default/Fallback: Assume relative path within the site (or show warning)
        console.warn(`Unsupported VITE_IMAGE_PROVIDER: ${imageProvider}. Returning relative path.`);
        return cleanImagePath; // Or maybe prepend '/vaults/...' structure if needed for local fallback
    }
}
