# Catalyst IDE — AI Developer Workspace

A browser-based development workspace with a code editor, task tracking, development activity views and assisted coding experiments.

**Current status:** Prototype source; public code execution requires isolation and security testing.

[Project directory](https://hasnainchavhan.github.io/#projects) · [Deployment and verification map](https://github.com/HasnainChavhan/HasnainChavhan.github.io/blob/main/docs/DEPLOYMENT_STATUS.md)

A Smart, AI-Powered Development Companion

**Author:** Hasnain Chavhan  
**Version:** 2.1.0  
**License:** ISC

## Overview

Catalyst IDE is a professional development tracking and productivity tool that combines real-time monitoring, intelligent AI agents, and a powerful code editor to accelerate your development workflow. Built with modern web technologies, it provides comprehensive insights into your development process while offering AI-assisted coding capabilities.

## Key Features

### Real-Time Dashboard
- Live statistics and activity monitoring
- Team performance metrics
- Task completion tracking
- Agent activity visualization
- Automated logging of all development activities

### Integrated Code IDE
- Monaco-based code editor with syntax highlighting
- Multi-language support (JavaScript, HTML, CSS, Python, JSON)
- Real-time code analysis
- Built-in terminal with command execution
- Live preview for web technologies
- Auto-save and session persistence

### Task Management System
- Create and track tasks with priority levels
- Assign tasks to specialized AI agents
- Status tracking (active, in-progress, completed)
- Deadline management and notifications
- Advanced filtering and organization

### Timeline and Activity Tracking
- Visual activity timeline with chronological history
- Filter by date, agent type, and activity
- Detailed metadata for each logged action
- Export capabilities for reporting
- Real-time updates

### AI-Powered Agent System
Four specialized AI agents to accelerate your workflow:

**Dev Agent** - Provides code generation, debugging assistance, and technical solutions

**Marketing Agent** - Creates campaign strategies and content planning

**Manager Agent** - Handles project planning and task organization

**Client Agent** - Processes requirements and analyzes feedback

### Team Collaboration
- Team member management interface
- Performance tracking and analytics
- Activity feed with real-time updates
- Customizable notifications

### Customization Options
- Dark mode support with persistent preferences
- Multiple color scheme options
- Adjustable font sizes
- Configurable workspace layouts

## Technology Stack

**Frontend Framework:** React 18  
**Build Tool:** Vite 4  
**Routing:** React Router DOM  
**Code Editor:** Monaco Editor  
**Styling:** Tailwind CSS  
**Icons:** Lucide React  
**Date Handling:** date-fns  
**Backend:** Firebase (Analytics & Authentication)

## Installation

### Prerequisites
- Node.js version 16 or higher
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Edge, Safari)

### Setup Instructions

1. Clone the repository:
```bash
git clone <repository-url>
cd catalyst-ide
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot module replacement |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |

## Project Structure

```
catalyst-ide/
├── src/
│   ├── components/          # React components
│   │   ├── Dashboard.jsx    # Main dashboard view
│   │   ├── CodeIDE.jsx      # Code editor component
│   │   ├── Tasks.jsx        # Task management
│   │   ├── Timeline.jsx     # Activity timeline
│   │   ├── AgentInterface.jsx  # AI agent interface
│   │   ├── Sidebar.jsx      # Navigation sidebar
│   │   └── ...
│   ├── utils/              # Utility functions
│   │   ├── storage.js      # Local storage management
│   │   ├── agents.js       # Agent configuration
│   │   └── aiAgents.js     # AI agent logic
│   ├── App.jsx             # Main application component
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── README.md              # Project documentation
```

## Usage Guide

### Dashboard
The dashboard provides an at-a-glance view of your development activity. Monitor real-time statistics including total logs, weekly entries, completed tasks, and AI agent activity levels.

### Code IDE
Access a full-featured code editor with:
- Syntax highlighting for multiple languages
- Integrated terminal for command execution
- Live preview for HTML, CSS, and JavaScript
- Code execution with output display
- Bug detection and fixing assistance
- Git commit integration

### Task Management
Create and organize development tasks:
- Set priority levels (low, medium, high)
- Assign to appropriate AI agents
- Track status progression
- Set deadlines and receive reminders
- Edit or delete tasks as needed

### AI Agents
Interact with specialized agents for different aspects of development:
- Request code assistance from the Dev Agent
- Generate marketing strategies with the Marketing Agent
- Create project plans using the Manager Agent
- Process client requirements via the Client Agent

### Timeline
Review your complete development history:
- Filter activities by agent, type, or timeframe
- View detailed metadata for each action
- Export activity logs for analysis
- Track productivity patterns

### Settings
Customize your experience:
- Toggle dark mode
- Select color schemes
- Adjust font sizes
- Configure notifications
- Manage data and backups

## Data Management

Catalyst IDE stores all data locally using browser localStorage. Features include:
- Automatic session saving
- Data export to JSON format
- Backup creation
- Cache management
- Complete data clearing option

## Security and Privacy

- All data stored locally in your browser
- No external data transmission (except Firebase analytics)
- Optional two-factor authentication
- Auto-lock session capability
- Data encryption options

## Browser Compatibility

Catalyst IDE is compatible with modern browsers:
- Chrome/Edge (version 90+)
- Firefox (version 88+)
- Safari (version 14+)

## Contributing

This project is developed and maintained by Hasnain Chavhan. For questions or suggestions, please refer to the project repository.

## Version History

**Version 2.1.0** (Current)
- Complete rebranding from CodeChrono to Catalyst IDE
- Enhanced UI/UX with professional design
- Improved AI agent capabilities
- Advanced task management features
- Comprehensive documentation

## Author

**Hasnain Chavhan**

## License

ISC License - See LICENSE file for details

---

**Catalyst IDE** - Accelerating development through intelligent automation and real-time insights.
