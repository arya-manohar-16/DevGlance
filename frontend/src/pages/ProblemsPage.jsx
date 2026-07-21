import React, { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import { PROBLEMS } from '../data/problems.js'
import { Link } from 'react-router';
import { ChevronRightIcon, Code2Icon, SearchIcon, XIcon } from 'lucide-react';
import { getDifficultyBadgeClass } from '../lib/utils.js';
import CursorEffect from '../components/CursorEffect.jsx';

function ProblemsPage() {

  const problems = Object.values(PROBLEMS);    
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  // Filter problems based on search and difficulty
  const filteredProblems = problems.filter(problem => {
    const matchesSearch = !searchQuery || 
      problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      problem.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      problem.difficulty.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDifficulty = difficultyFilter === 'All' || 
      problem.difficulty === difficultyFilter;
    
    return matchesSearch && matchesDifficulty;
  });

  const easyProblemsCount = problems.filter(p => p.difficulty === "Easy").length;
  const mediumProblemsCount = problems.filter(p => p.difficulty === "Medium").length;
  const hardProblemsCount = problems.filter(p => p.difficulty === "Hard").length;
  return (
    <div className='min-h-screen bg-base-200 relative'>
      <CursorEffect />
      <div className="relative z-10">
        <Navbar/>
        <div className='max-w-6xl mx-auto px-4 py-12'>
          <div className='mb-8'>
            <h1 className='text-4xl font-bold mb-2'>Practice Problems</h1>
              <p className='text-base-content/70'>
                Improve your coding skills through practice, discussion, and feedback. 
              </p>
          </div>

          {/* Search and Filter Bar */}
          <div className='mb-6 space-y-4'>
            <div className='flex items-center gap-3'>
              <div className='relative flex-1'>
                <SearchIcon className='absolute left-4 top-1/2 -translate-y-1/2 size-5 text-base-content/40' />
                <input
                  type='text'
                  className='input w-full pl-12 pr-10 bg-base-100/70 backdrop-blur-md border border-base-content/10 focus:input-info transition-all duration-200'
                  placeholder='Search problems by title, category, or difficulty...'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    className='absolute right-3 top-1/2 -translate-y-1/2 btn btn-ghost btn-xs btn-circle'
                    onClick={() => setSearchQuery('')}
                  >
                    <XIcon className='size-3' />
                  </button>
                )}
              </div>
            </div>
            <div className='flex items-center gap-2'>
              {['All', 'Easy', 'Medium', 'Hard'].map((difficulty) => (
                <button
                  key={difficulty}
                  className={`btn btn-sm transition-all duration-200 ${
                    difficultyFilter === difficulty
                      ? difficulty === 'All'
                        ? 'btn-info'
                        : difficulty === 'Easy'
                        ? 'btn-success'
                        : difficulty === 'Medium'
                        ? 'btn-warning'
                        : 'btn-error'
                      : 'btn-ghost'
                  }`}
                  onClick={() => setDifficultyFilter(difficulty)}
                >
                  {difficulty}
                  {difficulty !== 'All' && (
                    <span className='badge badge-xs ml-1'>
                      {difficulty === 'Easy' ? easyProblemsCount : difficulty === 'Medium' ? mediumProblemsCount : hardProblemsCount}
                    </span>
                  )}
                </button>
              ))}
              {(searchQuery || difficultyFilter !== 'All') && (
                <span className='text-sm text-base-content/50 ml-2'>
                  {filteredProblems.length} of {problems.length} problems
                </span>
              )}
            </div>
          </div>

           <div className='space-y-4'>
              {filteredProblems.length === 0 ? (
                <div className='card bg-base-100/70 backdrop-blur-md border border-base-content/10 p-12 text-center'>
                  <SearchIcon className='size-12 mx-auto mb-4 text-base-content/20' />
                  <h3 className='text-xl font-semibold mb-2'>No problems found</h3>
                  <p className='text-base-content/50'>
                    Try adjusting your search or filter criteria
                  </p>
                  <button 
                    className='btn btn-info btn-sm mt-4 mx-auto'
                    onClick={() => { setSearchQuery(''); setDifficultyFilter('All'); }}
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
              filteredProblems.map(problem =>(
                <Link key={problem.id}
                  to={`/problem/${problem.id}`}
                  className='card bg-base-100/70 backdrop-blur-md border border-base-content/10 hover:border-info/30 hover:shadow-lg hover:shadow-info/10 hover:scale-[1.01] transition-all duration-300'
                >
                  <div className=' card-body'>
                    <div className='flex items-center justify-between gap-4'>
                      {/*left side*/}
                      <div className=' felx-1'>
                        <div className='flex items-center gap-3 mb-2'>
                          <div className='size-12 rounded-lg bg-info/10 flex items-center justify-center'>
                            <Code2Icon className='size-6 text-info'/>
                          </div>
                          <div className='flex-1  '>
                            <div className='flex items-center gap-2 mb-1'>
                              <h2 className='text-xl font-bold'>{problem.title}</h2>
                              <span className={`badge ${getDifficultyBadgeClass(problem.difficulty)}`}>
                                {problem.difficulty}
                              </span>
                            </div>
                            <p className='text-sm text-base-content/60'>{problem.category}</p>
                          </div>
                        </div>
                        <p className='text-base-content/80 mb-3'>{problem.description.text}</p>
                      </div>
                      {/*right side*/}
                      <div className='flex items-center gap-2 text-info mb-15'>
                        <span className='font-medium'>Solve</span>
                        <ChevronRightIcon className='size-5'/>
                      </div>
                    </div>
                  </div>
                </Link>
              )))}
           </div> 

           {/*Stats*/}
           <div className='mt-12 card bg-base-100/70 backdrop-blur-md border border-base-content/10 shadow-lg'>
              <div className='card-body'>
                <div className=' stats stats-vertical lg:stats-horizontal'>
                  <div className='stat'>
                    <div className='stat-title'>Total Problems</div>
                    <div className='stat-value text-info'>{problems.length}</div>
                  </div>
                  <div className='stat'>
                    <div className='stat-title'>Easy</div>
                    <div className='stat-value text-success'>{easyProblemsCount}</div>
                  </div>
                  <div className='stat'>
                    <div className='stat-title'>Medium</div>
                    <div className='stat-value text-warning'>{mediumProblemsCount}</div>
                  </div>
                  <div className='stat'>
                    <div className='stat-title'>Hard</div>
                    <div className='stat-value text-error'>{hardProblemsCount}</div>
                  </div>
                </div>
              </div>
           </div>
        </div>
      </div> 
    </div>
  )
}

export default ProblemsPage