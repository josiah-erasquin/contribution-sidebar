
import React, { useState, useEffect } from 'react';
import './App.css';

// Importing icons from lucide-react
// Note: You'll need to install lucide-react with: npm install lucide-react
import { 
  MessageCircle, 
  Users, 
  BookOpen, 
  Bookmark, 
  BarChart2, 
  MessageSquare, 
  Star, 
  Send, 
  ThumbsUp, 
  CheckSquare, 
  Filter, 
  ArrowUpDown, 
  Reply, 
  Clock, 
  ExternalLink,
  Upload,
  User,
  Paperclip
} from 'lucide-react';

const SessionSidebar = () => {
  const [activeTab, setActiveTab] = useState('currentTopic');
  const [contributions, setContributions] = useState([]);
  const [newContribution, setNewContribution] = useState('');
  const [contributionType, setContributionType] = useState('insight');
  const [selectedTopic, setSelectedTopic] = useState(1);
  const [showReplyForm, setShowReplyForm] = useState(null);
  const [replyType, setReplyType] = useState('insight');
  const [replyContent, setReplyContent] = useState('');
  const [resourceType, setResourceType] = useState('url');
  const [experienceType, setExperienceType] = useState('success');
  
  // For resource fields
  const [resourceName, setResourceName] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');
  const [resourceDescription, setResourceDescription] = useState('');
  
  // Filter and sort options
  const [filterType, setFilterType] = useState('all');
  const [sortOption, setSortOption] = useState('popular');
  
  const [topics, setTopics] = useState([
    { id: 1, title: 'AI Ethics Framework', count: 12, active: true },
    { id: 2, title: 'Regulatory Compliance', count: 8, active: false },
    { id: 3, title: 'Implementation Challenges', count: 5, active: false }
  ]);
  
  // Simulated data
  useEffect(() => {
    // This would normally come from an API
    const sampleContributions = [
      {
        id: 1,
        topicId: 1,
        user: { name: 'Dr. Sarah Chen', avatar: '/api/placeholder/32/32' },
        content: "The European approach to AI regulation seems more comprehensive than what we are seeing in the US.",
        type: 'insight',
        votes: 8,
        bookmarks: 3,
        actionItems: 2,
        timestamp: '2 min ago',
        replies: [
          {
            id: 101,
            user: { name: 'Kevin Martinez', avatar: '/api/placeholder/32/32' },
            content: "I agree, but I think the US approach allows more innovation while still protecting consumers.",
            type: 'insight',
            votes: 4,
            timestamp: '1 min ago'
          }
        ]
      },
      {
        id: 2,
        topicId: 1,
        user: { name: 'Michael Robinson', avatar: '/api/placeholder/32/32' },
        content: "Has anyone implemented the model cards approach in healthcare AI? Looking for practical examples.",
        type: 'question',
        votes: 3,
        bookmarks: 1,
        actionItems: 0,
        timestamp: '5 min ago',
        replies: []
      },
      {
        id: 3,
        topicId: 1,
        user: { name: 'You', avatar: '/api/placeholder/32/32', isYou: true },
        content: "In our company, we have found that interpretability tools have actually improved model performance rather than hindering it.",
        type: 'experience',
        votes: 5,
        bookmarks: 2,
        actionItems: 1,
        timestamp: '6 min ago',
        replies: []
      },
      {
        id: 4,
        topicId: 2,
        user: { name: 'Emily Johnson', avatar: '/api/placeholder/32/32' },
        content: "Our team created this whitepaper on GDPR compliance for AI systems that might be helpful.",
        type: 'resource',
        resourceUrl: 'https://example.com/whitepaper.pdf',
        resourceName: 'GDPR Compliance for AI Systems',
        resourceDescription: 'A comprehensive guide to navigating European regulations',
        votes: 7,
        bookmarks: 8,
        actionItems: 3,
        timestamp: '15 min ago',
        replies: []
      },
      {
        id: 5,
        topicId: 3,
        user: { name: 'Alex Wong', avatar: '/api/placeholder/32/32' },
        content: "We successfully implemented fairness audits as part of our CI/CD pipeline, which helped catch bias issues early.",
        type: 'experience',
        experienceType: 'success',
        votes: 9,
        bookmarks: 4,
        actionItems: 5,
        timestamp: '20 min ago',
        replies: []
      }
    ];
    
    setContributions(sampleContributions);
  }, []);
  
  const handleContribute = () => {
    if (!newContribution.trim()) return;
    
    const contribution = {
      id: Math.max(...contributions.map(c => c.id)) + 1,
      topicId: selectedTopic,
      user: { name: 'You', avatar: '/api/placeholder/32/32', isYou: true },
      content: newContribution,
      type: contributionType,
      votes: 0,
      bookmarks: 0,
      actionItems: 0,
      timestamp: 'Just now',
      replies: []
    };
    
    // Add additional fields based on contribution type
    if (contributionType === 'resource' && resourceType === 'url') {
      contribution.resourceUrl = resourceUrl;
      contribution.resourceName = resourceName;
      contribution.resourceDescription = resourceDescription;
    }
    
    if (contributionType === 'experience') {
      contribution.experienceType = experienceType;
    }
    
    setContributions([contribution, ...contributions]);
    setNewContribution('');
    setResourceName('');
    setResourceUrl('');
    setResourceDescription('');
  };
  
  const handleReply = (contributionId) => {
    if (!replyContent.trim()) return;
    
    const reply = {
      id: Date.now(),
      user: { name: 'You', avatar: '/api/placeholder/32/32', isYou: true },
      content: replyContent,
      type: replyType,
      votes: 0,
      timestamp: 'Just now'
    };
    
    setContributions(contributions.map(contribution => 
      contribution.id === contributionId 
        ? {...contribution, replies: [...contribution.replies, reply]}
        : contribution
    ));
    
    setShowReplyForm(null);
    setReplyContent('');
  };
  
  const handleVote = (id, isReply = false, parentId = null) => {
    if (isReply) {
      setContributions(contributions.map(contribution => 
        contribution.id === parentId 
          ? {
              ...contribution, 
              replies: contribution.replies.map(reply => 
                reply.id === id 
                  ? {...reply, votes: reply.votes + 1}
                  : reply
              )
            }
          : contribution
      ));
    } else {
      setContributions(contributions.map(contribution => 
        contribution.id === id 
          ? {...contribution, votes: contribution.votes + 1}
          : contribution
      ));
    }
  };
  
  const handleBookmark = (id) => {
    setContributions(contributions.map(contribution => 
      contribution.id === id 
        ? {...contribution, bookmarks: contribution.bookmarks + 1}
        : contribution
    ));
  };
  
  const handleActionItem = (id) => {
    setContributions(contributions.map(contribution => 
      contribution.id === id 
        ? {...contribution, actionItems: contribution.actionItems + 1}
        : contribution
    ));
  };
  
  // Filter contributions based on active topic and filter settings
  const filteredContributions = contributions
    .filter(c => {
      if (activeTab === 'currentTopic') {
        return c.topicId === selectedTopic;
      }
      return true; // Show all contributions in the "All Topics" view
    })
    .filter(c => {
      if (filterType === 'all') return true;
      return c.type === filterType;
    })
    .sort((a, b) => {
      if (sortOption === 'popular') {
        return b.votes - a.votes;
      } else { // recent
        // This is a simplification - in a real app, you'd compare actual timestamps
        return a.id < b.id ? 1 : -1;
      }
    });
  
  // Placeholder attendees data
  const attendees = [
    { id: 1, name: 'Dr. Sarah Chen', title: 'AI Ethics Researcher', match: 92 },
    { id: 2, name: 'Kevin Martinez', title: 'ML Implementation Lead', match: 85 },
    { id: 3, name: 'Emily Johnson', title: 'Data Policy Advisor', match: 78 }
  ];

  // Render contribution form based on type
  const renderContributionForm = () => {
    switch(contributionType) {
      case 'question':
        return (
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-700">Ask a question to the speaker:</label>
            <input
              type="text"
              placeholder="Type your question here..."
              className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
              value={newContribution}
              onChange={(e) => setNewContribution(e.target.value)}
            />
          </div>
        );
      case 'insight':
        return (
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-700">Your Idea or Insight:</label>
            <textarea
              placeholder="Share your thoughts..."
              className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
              rows="2"
              value={newContribution}
              onChange={(e) => setNewContribution(e.target.value)}
            />
          </div>
        );
      case 'experience':
        return (
          <div className="space-y-2">
            <div className="flex space-x-2 mb-2">
              <button 
                className={`text-xs px-2 py-1 rounded-full ${experienceType === 'success' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}
                onClick={() => setExperienceType('success')}
              >
                🌟 Success Story
              </button>
              <button 
                className={`text-xs px-2 py-1 rounded-full ${experienceType === 'tried' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                onClick={() => setExperienceType('tried')}
              >
                🔄 I've Tried This
              </button>
            </div>
            <textarea
              placeholder={experienceType === 'success' ? "Here's how this helped me..." : "Share what you did and how it went..."}
              className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
              rows="2"
              value={newContribution}
              onChange={(e) => setNewContribution(e.target.value)}
            />
          </div>
        );
      case 'resource':
        return (
          <div className="space-y-2">
            <div className="flex space-x-2 mb-2">
              <button 
                className={`text-xs px-2 py-1 rounded-full ${resourceType === 'url' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                onClick={() => setResourceType('url')}
              >
                <ExternalLink className="w-3 h-3 inline mr-1" /> URL
              </button>
              <button 
                className={`text-xs px-2 py-1 rounded-full ${resourceType === 'pdf' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                onClick={() => setResourceType('pdf')}
              >
                <Upload className="w-3 h-3 inline mr-1" /> PDF
              </button>
              <button 
                className={`text-xs px-2 py-1 rounded-full ${resourceType === 'contact' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                onClick={() => setResourceType('contact')}
              >
                <User className="w-3 h-3 inline mr-1" /> Contact
              </button>
            </div>
            {resourceType === 'url' && (
              <>
                <input
                  type="text"
                  placeholder="Resource Name"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  value={resourceName}
                  onChange={(e) => setResourceName(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="URL"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  value={resourceUrl}
                  onChange={(e) => setResourceUrl(e.target.value)}
                />
                <textarea
                  placeholder="Description"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  rows="2"
                  value={resourceDescription}
                  onChange={(e) => setResourceDescription(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Comments (optional)"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  value={newContribution}
                  onChange={(e) => setNewContribution(e.target.value)}
                />
              </>
            )}
            {resourceType === 'pdf' && (
              <>
                <input
                  type="text"
                  placeholder="Resource Name"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  value={resourceName}
                  onChange={(e) => setResourceName(e.target.value)}
                />
                <div className="border border-dashed border-gray-300 rounded-md p-4 text-center">
                  <Paperclip className="w-5 h-5 mx-auto text-gray-400" />
                  <p className="text-xs text-gray-500 mt-1">Upload PDF (click or drag)</p>
                </div>
                <textarea
                  placeholder="Description"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  rows="2"
                  value={resourceDescription}
                  onChange={(e) => setResourceDescription(e.target.value)}
                />
              </>
            )}
            {resourceType === 'contact' && (
              <>
                <input
                  type="text"
                  placeholder="Person/Company Name"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  value={resourceName}
                  onChange={(e) => setResourceName(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="URL or Contact Info"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  value={resourceUrl}
                  onChange={(e) => setResourceUrl(e.target.value)}
                />
                <textarea
                  placeholder="Description"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  rows="2"
                  value={resourceDescription}
                  onChange={(e) => setResourceDescription(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Tags (comma separated)"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  value={newContribution}
                  onChange={(e) => setNewContribution(e.target.value)}
                />
              </>
            )}
          </div>
        );
      default:
        return null;
    }
  };
  
  // Render a single contribution
  const renderContribution = (contribution, isReply = false, parentId = null) => (
    <div key={contribution.id} className="bg-gray-50 rounded-md p-3 border border-gray-100">
      <div className="flex items-start">
        <img 
          src={contribution.user.avatar} 
          alt={contribution.user.name} 
          className="w-8 h-8 rounded-full mr-2"
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-800">
            {contribution.user.isYou ? 'You' : contribution.user.name}
          </p>
          <p className="text-sm text-gray-600 mt-1">{contribution.content}</p>
          
          {/* Resource details if applicable */}
          {contribution.type === 'resource' && contribution.resourceName && (
            <div className="mt-2 p-2 bg-gray-100 rounded text-xs">
              <p className="font-medium">{contribution.resourceName}</p>
              {contribution.resourceUrl && (
                <a href={contribution.resourceUrl} className="text-blue-600 block truncate hover:underline" target="_blank" rel="noopener noreferrer">
                  {contribution.resourceUrl}
                </a>
              )}
              {contribution.resourceDescription && (
                <p className="text-gray-600 mt-1">{contribution.resourceDescription}</p>
              )}
            </div>
          )}
          
          <div className="flex justify-between items-center mt-2">
            <div className="flex items-center">
              <span className="text-xs text-gray-500">{contribution.timestamp}</span>
              <span className="mx-1 text-gray-300">•</span>
              <span className="text-xs text-gray-500">
                {contribution.type === 'insight' && 'Insight'}
                {contribution.type === 'question' && 'Question'}
                {contribution.type === 'experience' && 'Experience'}
                {contribution.type === 'resource' && 'Resource'}
              </span>
            </div>
            <div className="flex space-x-2">
              {!isReply && (
                <>
                  <button 
                    className="flex items-center text-xs text-gray-500 hover:text-blue-600"
                    onClick={() => handleBookmark(contribution.id)}
                    title="Add to Notebook"
                  >
                    <Bookmark className="w-3 h-3 mr-1" />
                    {contribution.bookmarks > 0 && contribution.bookmarks}
                  </button>
                  <button 
                    className="flex items-center text-xs text-gray-500 hover:text-green-600"
                    onClick={() => handleActionItem(contribution.id)}
                    title="Add as Action Item"
                  >
                    <CheckSquare className="w-3 h-3 mr-1" />
                    {contribution.actionItems > 0 && contribution.actionItems}
                  </button>
                </>
              )}
              <button 
                className="flex items-center text-xs text-gray-500 hover:text-blue-600"
                onClick={() => handleVote(contribution.id, isReply, parentId)}
              >
                <ThumbsUp className="w-3 h-3 mr-1" />
                {contribution.votes}
              </button>
              {!isReply && (
                <button 
                  className="flex items-center text-xs text-gray-500 hover:text-blue-600"
                  onClick={() => setShowReplyForm(contribution.id)}
                >
                  <Reply className="w-3 h-3 mr-1" />
                  {contribution.replies.length > 0 && contribution.replies.length}
                </button>
              )}
            </div>
          </div>
          
          {/* Replies */}
          {!isReply && contribution.replies.length > 0 && (
            <div className="mt-2 ml-4 space-y-2 border-l-2 border-gray-200 pl-3">
              {contribution.replies.map(reply => renderContribution(reply, true, contribution.id))}
            </div>
          )}
          
          {/* Reply form */}
          {!isReply && showReplyForm === contribution.id && (
            <div className="mt-2 pt-2 border-t border-gray-200">
              <div className="flex mb-2">
                <button 
                  className={`text-xs px-2 py-1 rounded-full mr-2 ${replyType === 'insight' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                  onClick={() => setReplyType('insight')}
                >
                  💡 Insight
                </button>
                <button 
                  className={`text-xs px-2 py-1 rounded-full mr-2 ${replyType === 'question' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                  onClick={() => setReplyType('question')}
                >
                  ❓ Question
                </button>
                <button 
                  className={`text-xs px-2 py-1 rounded-full ${replyType === 'experience' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                  onClick={() => setReplyType('experience')}
                >
                  🌟 Experience
                </button>
              </div>
              <div className="flex">
                <input
                  type="text"
                  placeholder="Reply..."
                  className="flex-1 border border-gray-200 rounded-l-md px-3 py-2 text-sm"
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleReply(contribution.id)}
                />
                <button 
                  className="bg-blue-600 text-white px-3 py-2 rounded-r-md"
                  onClick={() => handleReply(contribution.id)}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-screen bg-white border-l border-gray-200 w-full max-w-sm">
      {/* Session Info */}
      <div className="p-3 border-b border-gray-200 bg-gray-50">
        <h2 className="text-sm font-semibold text-gray-800 truncate">AI Ethical Frameworks Panel</h2>
        <div className="flex justify-between items-center mt-1">
          <span className="text-xs text-gray-500">Room 204 • 10:30-11:45 AM</span>
          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
            75 attendees
          </span>
        </div>
      </div>
      
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200">
        <button 
          className={`flex items-center px-3 py-2 text-sm font-medium ${activeTab === 'currentTopic' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('currentTopic')}
        >
          <MessageCircle className="w-4 h-4 mr-1" />
          <span>Current Topic</span>
        </button>
        <button 
          className={`flex items-center px-3 py-2 text-sm font-medium ${activeTab === 'allTopics' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('allTopics')}
        >
          <MessageSquare className="w-4 h-4 mr-1" />
          <span>Past Topics</span>
        </button>
        <button 
          className={`flex items-center px-3 py-2 text-sm font-medium ${activeTab === 'attendees' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('attendees')}
        >
          <Users className="w-4 h-4 mr-1" />
          <span>Attendees</span>
        </button>
      </div>
      
      {/* Content Area - Scrollable */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'currentTopic' && (
          <div className="p-3">
            {/* Current Topic */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-sm font-semibold text-gray-700">Current Topic</h3>
                <div className="flex space-x-2">
                  <select 
                    className="text-xs border border-gray-200 rounded px-2 py-1 bg-white"
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(Number(e.target.value))}
                  >
                    {topics.map(topic => (
                      <option key={topic.id} value={topic.id}>{topic.title}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
                <h4 className="font-medium text-blue-800">
                  {topics.find(t => t.id === selectedTopic)?.title}
                </h4>
                <p className="text-xs text-blue-700 mt-1">
                  {contributions.filter(c => c.topicId === selectedTopic).length} contributions • Active now
                </p>
              </div>
            </div>
            
            {/* Contribution input */}
            <div className="mb-4">
              <div className="flex mb-2">
                <button 
                  className={`text-xs px-2 py-1 rounded-full mr-2 ${contributionType === 'insight' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                  onClick={() => setContributionType('insight')}
                >
                  💡 Share Insight
                </button>
                <button 
                  className={`text-xs px-2 py-1 rounded-full mr-2 ${contributionType === 'question' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                  onClick={() => setContributionType('question')}
                >
                  ❓ Ask Question
                </button>
                <button 
                  className={`text-xs px-2 py-1 rounded-full mr-2 ${contributionType === 'experience' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                  onClick={() => setContributionType('experience')}
                >
                  🌟 Share Experience
                </button>
                <button 
                  className={`text-xs px-2 py-1 rounded-full ${contributionType === 'resource' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                  onClick={() => setContributionType('resource')}
                >
                  📚 Add Resource
                </button>
              </div>
              
              {renderContributionForm()}
              
              <button 
                className="mt-2 w-full bg-blue-600 text-white py-2 rounded-md text-sm font-medium"
                onClick={handleContribute}
              >
                Share with Group
              </button>
            </div>
            
            {/* Contributions List */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-sm font-semibold text-gray-700">Contributions</h3>
                <div className="flex space-x-2">
                  <select 
                    className="text-xs border border-gray-200 rounded px-2 py-1 bg-white"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                  >
                    <option value="popular">Most Popular</option>
                    <option value="recent">Most Recent</option>
                  </select>
                </div>
              </div>
              
              {/* Contribution Items */}
              <div className="space-y-3">
                {filteredContributions
                  .filter(c => c.topicId === selectedTopic)
                  .map(contribution => renderContribution(contribution))}
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'allTopics' && (
          <div className="p-3">
            {/* Filter Controls */}
            <div className="mb-4 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <span className="text-xs font-medium text-gray-700">Filter:</span>
                <select 
                  className="text-xs border border-gray-200 rounded px-2 py-1 bg-white"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option value="all">All</option>
                  <option value="question">Questions</option>
                  <option value="insight">Insights</option>
                  <option value="experience">Experiences</option>
                  <option value="resource">Resources</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <ArrowUpDown className="w-4 h-4 text-gray-500" />
                <span className="text-xs font-medium text-gray-700">Sort:</span>
                <select 
                  className="text-xs border border-gray-200 rounded px-2 py-1 bg-white"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option value="popular">Most Popular</option>
                  <option value="recent">Most Recent</option>
                </select>
              </div>
            </div>
            
            {/* Topic List */}
            <div className="space-y-4 mb-4">
              {topics.map(topic => (
                <div key={topic.id} className="border border-gray-200 rounded-md p-3">
                  <h3 className="font-medium text-gray-800">{topic.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {contributions.filter(c => c.topicId === topic.id).length} contributions
                  </p>
                  
                  {/* Show top contribution from each topic */}
                  {contributions
                    .filter(c => c.topicId === topic.id)
                    .sort((a, b) => b.votes - a.votes)
                    .slice(0, 1)
                    .map(contribution => (
                      <div key={contribution.id} className="mt-2 p-2 bg-gray-50 rounded-md">
                        <p className="text-xs text-gray-600 truncate">{contribution.content}</p>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-gray-500">{contribution.user.name}</span>
                          <div className="flex items-center">
                            <ThumbsUp className="w-3 h-3 text-blue-500 mr-1" />
                            <span className="text-xs text-gray-500">{contribution.votes}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                  <button 
                    className="text-xs text-blue-600 mt-2 hover:underline"
                    onClick={() => {
                      setSelectedTopic(topic.id);
                      setActiveTab('currentTopic');
                    }}
                  >
                    View all contributions
                  </button>
                </div>
              ))}
            </div>
            
            {/* All Contributions (filtered) */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">All Contributions</h3>
              <div className="space-y-3">
                {filteredContributions.map(contribution => renderContribution(contribution))}
              </div>
              
              {/* Generate Personalized Takeaways button (only appears after session ends) */}
              <div className="mt-4 p-3 bg-blue-50 rounded-md border border-blue-100">
                <h4 className="text-sm font-medium text-blue-800">Session Complete</h4>
                <p className="text-xs text-blue-700 mt-1">Generate personalized takeaways based on the content and your interests.</p>
                <button className="mt-2 w-full bg-blue-600 text-white py-2 rounded-md text-sm font-medium">
                  Generate Takeaways
                </button>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'attendees' && (
          <div className="p-3">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-semibold text-gray-700">Attendees</h3>
              <span className="text-xs text-gray-500">75 people</span>
            </div>
            
            {/* Attendees list */}
            <div className="space-y-3">
              {attendees.map(attendee => (
                <div key={attendee.id} className="flex items-center p-2 hover:bg-gray-50 rounded-md">
                  <img 
                    src={`/api/placeholder/32/32`} 
                    alt={attendee.name} 
                    className="w-8 h-8 rounded-full mr-2"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{attendee.name}</p>
                    <p className="text-xs text-gray-500 truncate">{attendee.title}</p>
                  </div>
                  <div className="flex items-center">
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      {attendee.match}% match
                    </span>
                  </div>
                </div>
              ))}
              
              <button className="mt-2 w-full border border-gray-200 text-gray-600 py-2 rounded-md text-sm">
                View All Attendees
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <main className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-screen-md">
        <SessionSidebar />
      </div>
    </main>
  )
}
