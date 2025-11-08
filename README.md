# Kaaval FIR - Digital Justice Platform

A comprehensive digital policing platform for Tamil Nadu that enables citizens to file FIRs online, track investigations in real-time, and access justice transparently.

## Features

### Core Functionality
- **Online FIR Filing**: Citizens can file FIRs anytime, anywhere with a multi-step guided form
- **Real-time Case Tracking**: Track case progress through all four stages (FIR → Investigation → Court → Verdict)
- **Evidence Upload**: Securely upload documents and photos as evidence
- **Bilingual Support**: Full Tamil and English language support

### Role-Based Access
1. **Citizens**
   - File FIRs online
   - Track case status
   - Upload evidence
   - View statistics

2. **Police Officers**
   - View all FIRs
   - Assign cases to themselves
   - Update investigation progress
   - Manage evidence

3. **Court Officials**
   - Review cases in court
   - Declare verdicts
   - Manage court proceedings

### User Interface
- Tamil Nadu Government colors (Deep Navy, Maroon, Gold)
- Responsive design for all devices
- Tricolor accent bars (Indian flag colors)
- Smooth transitions and hover effects
- Professional and accessible design

## Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL with Row Level Security)
- **Authentication**: Supabase Auth (Email/Password)
- **Icons**: Lucide React

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- Supabase account and project

### Environment Variables
The `.env` file contains your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Installation
```bash
npm install
npm run dev
```

### Database Setup
The database schema has been automatically created with the following tables:
- `profiles` - User profiles with role-based access
- `firs` - FIR records with full incident details
- `evidence` - Evidence files and metadata
- `investigations` - Investigation progress tracking
- `court_cases` - Court case management
- `verdicts` - Final verdicts and sentences
- `case_timeline` - Timeline of all case events
- `statistics` - Aggregated statistics

All tables have Row Level Security (RLS) enabled for data protection.

## Workflow Stages

1. **FIR Filing (Blue)**: Citizen submits complaint with evidence
2. **Investigation (Orange)**: Police investigate and update progress
3. **Court Proceedings (Gold)**: Case moves to court for hearings
4. **Verdict Declaration (Green)**: Final judgment announced

## Security Features

- Email/password authentication with Supabase
- Role-based access control (RLS policies)
- Secure evidence file storage
- Protected API endpoints
- Session management

## User Roles

### Creating Users
Users register through the platform and are assigned the "citizen" role by default. Police and court officials need to be manually upgraded in the database:

```sql
UPDATE profiles SET role = 'police', badge_number = '12345', designation = 'Inspector' WHERE id = 'user_id';
UPDATE profiles SET role = 'court', designation = 'Judge' WHERE id = 'user_id';
```

## Key Pages

- **Home**: Hero banner, workflow visualization, live statistics
- **File FIR**: Multi-step form with validation
- **Track Case**: FIR number search with progress timeline
- **Statistics**: Real-time analytics and district-wise data
- **Help Center**: FAQs and contact information
- **Police Dashboard**: FIR management and assignment
- **Court Panel**: Case review and verdict declaration

## Bilingual Support

The platform supports both English and Tamil languages. Users can toggle between languages using the button in the header. All pages, forms, and notifications are fully translated.

## Color Scheme

- Deep Navy: `#002B5B` - Primary color
- Maroon: `#7A1414` - Accent color
- Gold: `#F7A600` - Highlight color
- White: `#F4F4F4` - Background color
- Tricolor: Orange, White, Green (Indian flag)

## Development

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run typecheck  # Type checking
npm run lint       # Lint code
```

## License

This is a demonstration platform for digital governance. © 2025 Tamil Nadu Police Prototype
