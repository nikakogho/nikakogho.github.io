import Views from '../components/Views'
import {Link} from 'react-router-dom'
// src/pages/VaultLayout.tsx
import React, { useLayoutEffect, useRef, useState } from 'react';
import { Outlet, useParams } from 'react-router-dom';
import FileTreeNode from '../components/FileTreeNode'; // Import tree node component
// Import helpers and types
import { VaultNote, normalizeNoteName } from '../utils/markdownHelper';
import { allNexusNotes, nexusFileTree } from '../data/nexusNotes';
// Import an icon for the toggle button (optional)
import { FiSidebar, FiChevronLeft, FiLayers } from 'react-icons/fi';
import './VaultExplorer.css';

// Define the context type that will be passed down via Outlet
export interface VaultOutletContext {
  allVaultNotes: VaultNote[]; // Pass the flat list for MarkdownRenderer
}

const VaultLayout: React.FC = () => {
    const [query,setQuery]=useState('')
    const results=query.trim()?allNexusNotes.filter(note=>note.displayName.toLowerCase().includes(query.toLowerCase().trim())):[]
    const vaultId = "Nexus";
    const { '*': notePath } = useParams();
    const currentNote = allNexusNotes.find(note => note.fullPath === normalizeNoteName(notePath ?? ''));
    const noteDisplayPath = currentNote
        ? currentNote.moduleKey.replace(/^\/Nexus\//, '').replace(/\.md$/i, '')
        : notePath;
    const breadcrumb = noteDisplayPath?.split('/') ?? [];
    const pathParts = currentNote?.fullPath.split('/') ?? [];
    const treeScroll = useRef<HTMLDivElement>(null);
    const [reveal, setReveal] = useState<{ path: string } | null>(null);

    // --- State for Sidebar Visibility ---
    const [isSidebarVisible, setIsSidebarVisible] = useState(false); // Sidebar invisible by default

    // --- State for Expanded Folders ---
    // Stores folder paths (normalized) that are currently open
    const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({});

    const allVaultNotes = allNexusNotes;
    const fileTree = nexusFileTree;

    // --- Handlers ---
    const toggleSidebar = () => setIsSidebarVisible(prev => !prev);

    const toggleFolderExpansion = (folderPath: string) => {
        setExpandedFolders(prev => ({
            ...prev,
            [folderPath]: !prev[folderPath] // Toggle the specific folder's state
        }));
    };

    function openBreadcrumb(index: number) {
        setQuery('');
        const folderCount = Math.min(index + 1, pathParts.length - 1);
        setExpandedFolders(Object.fromEntries(
            pathParts.slice(0, folderCount).map((_, depth) => [pathParts.slice(0, depth + 1).join('/'), true])
        ));
        setIsSidebarVisible(true);
        setReveal({ path: pathParts.slice(0, index + 1).join('/') });
    }

    useLayoutEffect(() => {
        if (!reveal || !treeScroll.current) return;
        const row = document.getElementById(`vault-node-${reveal.path}`);
        if (!row) return;
        const scroll = treeScroll.current;
        scroll.scrollTop += row.getBoundingClientRect().top - scroll.getBoundingClientRect().top - 4;
    }, [reveal]);
    // --- End Handlers ---

    if (!vaultId) {
        return <div>Error: Vault ID not found in layout.</div>;
    }

    // Context object to pass down to NotePage
    const outletContext: VaultOutletContext = { allVaultNotes: allVaultNotes };

    return (
        // Add conditional class for sidebar visibility styling
        <div className={`note-page-layout vault-workspace ${isSidebarVisible ? 'sidebar-visible' : 'sidebar-hidden'}`}>
            <div className="vault-toolbar">
                <button type="button" onClick={toggleSidebar} className="vault-sidebar-toggle" aria-expanded={isSidebarVisible} aria-controls="vault-explorer">
                    <FiSidebar aria-hidden="true" /><span>{isSidebarVisible ? 'Hide explorer' : 'Browse notes'}</span>
                </button>
                {breadcrumb.length > 1 && <nav className="vault-toolbar-label vault-breadcrumb" aria-label="Note path">
                    {breadcrumb.map((part, index) => <span key={index}>
                        {index > 0 && <span className="vault-breadcrumb-divider" aria-hidden="true">/</span>}
                        {currentNote
                            ? <button type="button" aria-controls="vault-explorer" onClick={() => openBreadcrumb(index)}>{part}</button>
                            : part}
                    </span>)}
                </nav>}
                <Views/>
            </div>
            {/* Sidebar Area - Conditionally Rendered */}
            {isSidebarVisible && (
                <aside className="note-page-sidebar" id="vault-explorer" aria-label="Note explorer">
                    <div className="vault-explorer-heading"><FiLayers aria-hidden="true" /><div><h3>Library</h3><span>{allVaultNotes.length.toLocaleString()} notes in Nexus</span></div><button type="button" onClick={toggleSidebar} aria-label="Close note explorer"><FiChevronLeft /></button></div>
                    <input type="search" placeholder="Search note titles" aria-label="Search note titles" className="note-search" value={query} onChange={e=>{setQuery(e.target.value);if(treeScroll.current)treeScroll.current.scrollTop=0}}/>
                    <div className="vault-tree-scroll" ref={treeScroll}>
                    {query.trim()?<div className="matches">{results.length===0?'No matching titles':results.map(note=><Link className="node-label" to={'/nexus/notes/'+note.fullPath} key={note.fullPath} onClick={()=>{if(innerWidth<=900)setIsSidebarVisible(false)}}>{note.displayName}</Link>)}</div>:<>
                    {fileTree && fileTree.children && (
                         <ul className="file-tree-root">
                            {/* Render tree, passing down state and toggle function */}
                            {fileTree.children.map(node => (
                                <FileTreeNode
                                    key={node.id}
                                    node={node}
                                    vaultId={vaultId}
                                    expandedFolders={expandedFolders}
                                    onToggleFolder={toggleFolderExpansion}
                                />
                            ))}
                         </ul>
                    )}
                    {!fileTree?.children?.length && <p>No notes found.</p>}</>}
                    </div>
                </aside>
            )}

            {/* Main Content Area */}
            <article className={currentNote?.fullPath==='-nexus'?'note-page-content start-note':'note-page-content'}>
                 {/* Toggle Button - Placed relative to content area */}

                {/* Child routes (NotePage) render here. Pass notes list via context */}
                <Outlet context={outletContext} />
            </article>
        </div>
    );
};

export default VaultLayout;

