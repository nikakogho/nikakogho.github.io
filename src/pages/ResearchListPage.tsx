// src/pages/ResearchListPage.tsx

import React, { useMemo } from 'react';
import { getAllResearchPosts, ResearchPost } from '../utils/researchHelper';
import PostCollectionPage from '../components/PostCollectionPage';

import {Link} from 'react-router-dom'
import {FiArrowRight,FiArrowUpRight,FiMail} from 'react-icons/fi'
import {useDesktop} from '../utils/useDesktop'
import {fellowship} from '../data/work'
import {cvUrl,profileLinks} from '../data/profileLinks'

function ResearchIntro(){
    const email=profileLinks.find(item=>item.id==='email')!
    const github=profileLinks.find(item=>item.id==='github')!
    return <div className="research-intro">
        <div className="fellowship">
            <a href="https://www.lasrlabs.org/" target="_blank" rel="noreferrer">{fellowship.org} <FiArrowUpRight/></a>
            <span>{fellowship.role}</span>
            <span className="term">{fellowship.dates}{fellowship.present&&'Present'}</span>
            <span>{fellowship.meta}</span>
        </div>
        <p>Arrival of superintelligence is the most important event in probably all of history, larger than the invention of fire, larger even than the first life forms. I do AI alignment research at LASR Labs, trying to make it go well for us.</p>
        <div className="chapter-links">
            <Link to="/about">Bio <FiArrowRight/></Link>
            <Link to="/about?section=work">Work <FiArrowRight/></Link>
            <Link to="/about?section=teaching">Teaching <FiArrowRight/></Link>
        </div>
        <div className="chapter-links research-contact">
            <a href={github.href} target="_blank" rel="noreferrer">{github.label} <FiArrowUpRight/></a>
            <a href={cvUrl} target="_blank" rel="noreferrer">CV <FiArrowUpRight/></a>
            <a href={email.href}><FiMail/> {email.href.slice(7)}</a>
        </div>
    </div>
}

const ResearchListPage: React.FC = () => {
    const desktop=useDesktop()
    const allPosts: ResearchPost[] = useMemo(() => getAllResearchPosts(), []);

    return (
        <PostCollectionPage
            kind="research"
            title={desktop?'AI alignment research':'Research'}
            intro={desktop&&<ResearchIntro/>}
            posts={allPosts}
            emptyLabel="No research papers found."
        />
    );
};

export default ResearchListPage;
