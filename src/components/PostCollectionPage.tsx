import { useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {getImageUrl} from '../utils/imageHelper'
import MarkdownRenderer from './MarkdownRenderer';
import {duration,dateLabel,ResearchNotes} from './Entry'
import {FiSearch,FiSliders,FiClock} from 'react-icons/fi'
import {design,mosaic} from '../design'
import {
  DEFAULT_POST_FILTERS,
  FilterablePost,
  filterAndSortPosts,
  getAvailableTags,
  PostFilters,
} from '../utils/postCollectionHelper';
import { VaultNote } from '../utils/markdownHelper';

const POSTS_PER_PAGE = 12;
const EMPTY_VAULT_NOTES: VaultNote[] = [];

function externalHost(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return href;
  }
}

type CollectionKind = 'blog' | 'research' | 'projects';

interface PostCollectionPageProps<T extends FilterablePost> {
  kind: CollectionKind;
  title: string;
  posts: readonly T[];
  emptyLabel: string;
  intro?: ReactNode;
  afterFeed?: ReactNode;
}

const PostCollectionPage = <T extends FilterablePost>({
  kind,
  title,
  posts,
  emptyLabel,
  intro,
  afterFeed,
}: PostCollectionPageProps<T>) => {
  const [more,setMore] = useState(false);
  const [filters, setFilters] = useState<PostFilters>(DEFAULT_POST_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);

  const availableTags = useMemo(() => getAvailableTags(posts), [posts]);
  const filteredPosts = useMemo(() => filterAndSortPosts(posts, filters), [posts, filters]);
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const currentPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [currentPage, filteredPosts]);

  const classPrefix = kind;
  const itemLabel = kind === 'blog' ? 'post' : kind === 'projects' ? 'project' : 'paper';
  const tagOptionsId = `${kind}-tag-options`;
  const hasActiveFilters = Boolean(
    filters.title || filters.tag || filters.keyword || filters.dateFrom || filters.dateTo,
  );
  const invalidDateRange = Boolean(
    filters.dateFrom && filters.dateTo && filters.dateFrom > filters.dateTo,
  );

  const updateFilter = <K extends keyof PostFilters>(key: K, value: PostFilters[K]) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setCurrentPage(1);
  };

  const resetControls = () => {
    setFilters(DEFAULT_POST_FILTERS);
    setCurrentPage(1);
  };

  return (
    <div className={`${classPrefix}-list-page content-list-page`}>
      <div className="content-list-header">
        <div>
          
          <h1>{kind === "blog" ? "Blog" : title}</h1>
        </div>
        {!intro&&<p className="content-list-count" aria-live="polite">
          {filteredPosts.length} {itemLabel}{filteredPosts.length === 1 ? '' : 's'}
        </p>}
      </div>
      {intro}
      <div className="archive">
      {kind==='blog'&&<nav className="subjects" aria-label="Filter by topic">
        <button aria-pressed={!filters.tag} onClick={()=>updateFilter('tag','')}>All posts</button>
        {availableTags.map(t=><button key={t} aria-pressed={filters.tag===t} onClick={()=>{updateFilter('tag',t===filters.tag?'':t)}}>{t}</button>)}
      </nav>}
      <div className="results">
      {(kind==="blog"||(kind==="research"?posts.length>4:posts.length>2))&&<section className="content-list-controls" aria-label={`${title} filters`}>
        <div className="content-filter-grid">
          <label>
            <span>Title</span><FiSearch aria-hidden="true"/>
            <input
              type="search"
              value={filters.title}
              onChange={(event) => updateFilter('title', event.target.value)}
              placeholder={`Search ${itemLabel} titles`}
              autoComplete="off"
            />
          </label>

          <button type="button" className="more" aria-expanded={more} onClick={()=>setMore(!more)}><FiSliders/> {more?"Close":"Filters"} {hasActiveFilters && !more?"•":""}</button>
          {more && <> <label>
            <span>Keyword</span>
            <input
              type="search"
              value={filters.keyword}
              onChange={(event) => updateFilter('keyword', event.target.value)}
              placeholder="Search inside content"
              autoComplete="off"
            />
          </label>

          <label>
            <span>Tag</span>
            <input
              type="search"
              value={filters.tag}
              onChange={(event) => updateFilter('tag', event.target.value)}
              placeholder="Filter by tag"
              list={tagOptionsId}
              autoComplete="off"
            />
            <datalist id={tagOptionsId}>
              {availableTags.map((tag) => <option key={tag} value={tag} />)}
            </datalist>
          </label>

          <label>
            <span>From</span>
            <input
              type="date"
              value={filters.dateFrom}
              max={filters.dateTo || undefined}
              onChange={(event) => updateFilter('dateFrom', event.target.value)}
            />
          </label>

          <label>
            <span>To</span>
            <input
              type="date"
              value={filters.dateTo}
              min={filters.dateFrom || undefined}
              onChange={(event) => updateFilter('dateTo', event.target.value)}
            />
          </label>

          <label>
            <span>Sort</span>
            <select
              value={filters.sortOrder}
              onChange={(event) => updateFilter('sortOrder', event.target.value as PostFilters['sortOrder'])}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label></>}
        </div>

        {(more||hasActiveFilters) && <div className="content-filter-footer">
          <p className={invalidDateRange ? 'content-filter-error' : ''} role={invalidDateRange ? 'alert' : undefined}>
            {invalidDateRange ? 'Choose an end date on or after the start date.' : filters.tag?'Topic · '+filters.tag:more?'Filters update as you type.':''}
          </p>
          <button
            type="button"
            className="content-filter-reset"
            onClick={resetControls}
            disabled={!hasActiveFilters && filters.sortOrder === 'newest'}
          >
            Clear filters
          </button>
        </div>}
      </section>}

      {currentPosts.length === 0 ? (
        <div className="content-list-empty">
          <h2>No matches found</h2>
          <p>{hasActiveFilters ? 'Try a broader title, tag, keyword, or date range.' : emptyLabel}</p>
          {hasActiveFilters && (
            <button type="button" onClick={resetControls}>Show every {itemLabel}</button>
          )}
        </div>
      ) : (

        <>
        <ul className="feed">
        {currentPosts.map(({frontmatter,slug,preview,content,externalUrl},i)=>{
          const {title,date,tags,cardImage}=frontmatter
          const url='/'+kind+'/'+slug
          if(kind==='projects')return <li className="project-preview" key={slug}>
           <Link className="headline" to={url}>
            {cardImage&&<img src={getImageUrl(cardImage,kind)} alt="" loading="lazy" onLoad={event=>event.currentTarget.classList.add("loaded")}/>}
            <div><h2>{title} <span aria-hidden="true">→</span></h2>
             {date&&<time>{dateLabel(date)}</time>}
             {preview&&<p>{preview}</p>}
            </div>
           </Link>
          </li>
          if(kind==='research'&&externalUrl)return <li className="external-item" key={slug}>
           <a className="headline" href={externalUrl} target="_blank" rel="noreferrer">
            <h2>{title} <span className="external-arrow" aria-hidden="true">↗</span></h2>
            <div className="external-meta">
             {date&&<time dateTime={date.slice(0,10)}>{dateLabel(date)}</time>}
             <span className="external-host">{externalHost(externalUrl)}</span>
            </div>
            {frontmatter.abstract&&<p className="external-summary">{frontmatter.abstract}</p>}
           </a>
          </li>
          const excerpt=kind==='blog'&&(design==='moon'||mosaic||(design==='bloom'&&i===0))
          return <li key={slug}>
           <Link className="headline" to={url}>
            {kind==='blog'&&<span className="minutes"><FiClock/>{duration(content)} min</span>}
            <h2>{title}{kind==='research'&&<span className="internal-arrow" aria-hidden="true"> →</span>}</h2>
            {date&&<time dateTime={date.slice(0,10)}>{dateLabel(date)}</time>}
           </Link>
           {kind==='research'?<div className="abstract"><MarkdownRenderer markdown={content} allVaultNotes={EMPTY_VAULT_NOTES} vaultId={kind}/></div>
            :excerpt&&<div className="synopsis"><MarkdownRenderer markdown={preview} allVaultNotes={EMPTY_VAULT_NOTES} vaultId={kind}/></div>}
           {excerpt&&tags?.length? <div className="topics">{tags?.map(t=><button key={t} onClick={()=>{updateFilter('tag',t);document.getElementById('main')?.scrollTo(0,0)}}>{t}</button>)}</div>:null}
          </li>
        })}
        </ul>
        {afterFeed}
        {kind==='research'&&<ResearchNotes/>}
        </>
      )}

      </div></div>
      {totalPages > 1 && (
        <nav className="pagination-controls" aria-label={`${title} pagination`}>
          <button
            type="button"
            onClick={()=>{setCurrentPage(currentPage-1);document.getElementById('main')?.scrollTo(0,0)}}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button
            type="button"
            onClick={()=>{setCurrentPage(currentPage+1);document.getElementById('main')?.scrollTo(0,0)}}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
};

export default PostCollectionPage;

