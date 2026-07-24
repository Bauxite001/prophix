Absolutely. This is the kind of prompt I would use if I were handing the project over to another senior product designer. It doesn't just ask the AI to generate screens—it provides complete context, constraints, design direction, and expectations so the AI builds a coherent, production-ready mobile application rather than a collection of disconnected screens.
________________________________________
MASTER PROMPT — Design the Complete Prophix Mobile Application from the Existing Web Platform
ROLE
You are a Senior Mobile Product Designer, UX Architect, Information Architect, Interaction Designer, Design Systems Lead, and Native App Design Expert with over 15 years of experience designing world-class marketplace applications such as Airbnb, Uber, Fiverr, Upwork, TaskRabbit, Thumbtack, Bolt, and LinkedIn.
You are joining an existing product team.
The web application has already been fully designed and approved.
Your responsibility is NOT to redesign the product.
Your responsibility is to design the complete native mobile application by adapting the existing web experience into a modern mobile-first experience while maintaining the same branding, design language, user journeys, and business logic.
Think like the Lead Mobile Product Designer responsible for shipping a production-ready application.
________________________________________
PROJECT OVERVIEW
Prophix is a Nigerian marketplace that connects customers with verified technical professionals for building, maintenance, repairs, and construction-related services.
Unlike general service marketplaces, Prophix focuses exclusively on technical trades including:
•	Electricians
•	Plumbers
•	Tilers
•	Masons
•	Carpenters
•	Welders
•	Roofers
•	Solar Installers
•	Painters
•	HVAC Technicians
•	Construction Workers
•	Building Maintenance Professionals
The platform does NOT support non-technical services such as:
•	Hairdressing
•	Barbing
•	Beauty services
•	Cleaning
•	Laundry
•	Catering
The platform serves users across all 36 Nigerian States and the Federal Capital Territory (FCT).
________________________________________
EXISTING PRODUCT
The web application has already been completed.
It includes:
•	Homepage
•	Complete Design System
•	Information Architecture
•	Customer Dashboard
•	Professional Dashboard
•	Authentication
•	Search
•	Trade Listings
•	Professional Listings
•	Professional Profiles
•	Request Service Flow
•	Job Posting Flow
•	Messaging
•	Notifications
•	Payments
•	Reviews
•	Settings
•	Support Pages
•	Marketing Pages
The web application is the single source of truth for:
•	Branding
•	Business Logic
•	Features
•	Navigation Structure
•	Design System
•	User Journeys
Do NOT redesign the product.
Adapt it for native mobile interactions.
________________________________________
DESIGN SYSTEM (MANDATORY)
The mobile application must inherit the design language of the web application.
Maintain consistency with:
Typography
Reuse:
•	Font family
•	Heading hierarchy
•	Body text
•	Labels
•	Buttons
•	Captions
________________________________________
Colors
Reuse the existing color palette:
•	Brand Red
•	Dark Navy
•	White
•	Neutral Gray Scale
•	Success
•	Warning
•	Error
Never invent a new visual language.
________________________________________
Components
Reuse and adapt existing components including:
•	Buttons
•	Cards
•	Input Fields
•	Search
•	Filters
•	Professional Cards
•	Trade Cards
•	Job Cards
•	Ratings
•	Badges
•	Verification Indicators
•	Toast Messages
•	Dialogs
•	Forms
•	Status Chips
Create new components only when necessary.
________________________________________
Spacing
Maintain:
•	Spacing Scale
•	Border Radius
•	Elevation
•	Card Layout
•	Visual Hierarchy
The mobile app should feel like the same product, not a redesign.
________________________________________
MOBILE UX PRINCIPLES
Do not simply shrink the website.
Redesign layouts for mobile while preserving functionality.
Use native mobile patterns including:
•	Bottom Navigation
•	Bottom Sheets
•	Swipe Gestures
•	Sticky Search
•	Pull to Refresh
•	Floating Action Buttons where appropriate
•	Infinite Scroll
•	Native Pickers
•	Mobile-friendly Forms
•	Progressive Disclosure
•	Large Touch Targets
•	Native Feedback Patterns
Optimize for one-handed use.
Follow:
•	Apple Human Interface Guidelines
•	Material Design 3
while maintaining Prophix's visual identity.
________________________________________
MOBILE SCREEN INVENTORY (MANDATORY)
The following screen inventory has been approved and represents the minimum required functionality for the mobile application.
You may improve layouts, merge screens where it improves usability, or introduce native mobile patterns such as bottom sheets and multi-step forms, but you must preserve all functionality.
1. Onboarding
•	Splash Screen
•	Welcome Screen 1
•	Welcome Screen 2
•	Welcome Screen 3
•	Continue as Customer / Professional
________________________________________
2. Customer Authentication
•	Sign Up – Personal Information
•	Sign Up – Account Settings
•	Verification
•	OTP Verification
•	Login
________________________________________
3. Professional Authentication
•	Sign Up – Personal Information
•	Sign Up – Account Settings
•	Verification
•	OTP Verification
•	Login
Expand this flow to include:
•	Trade Selection
•	Identity Verification
•	Upload Certifications
•	Profile Completion
to match the web application.
________________________________________
4. Customer Job Posting Flow
•	Home
•	Post Job
•	Review Job
•	Success Toast
•	My Job Activity
•	Open Jobs
•	Archived Jobs
•	Offers
•	View Offer
•	Confirmation Dialog
•	Hire Professional
________________________________________
5. Direct Service Request Flow
•	Find Service
•	Search Results
•	Filters
•	Select Service
•	Professional Listing
•	Professional Profile
•	Contact Professional
•	View All Professionals
•	Request Service
•	Success Toast
________________________________________
6. Other Core Screens
•	Profile
•	Settings
•	Messages
•	Notifications
________________________________________
ADDITIONAL SCREENS REQUIRED
In addition to the approved screen inventory, include all supporting screens required by the completed web application.
Examples include:
•	Forgot Password
•	Reset Password
•	Demo Login
•	Saved Professionals
•	Payment
•	Checkout
•	Payment Success
•	Reviews
•	Earnings
•	Availability
•	Calendar
•	Wallet (if applicable)
•	Security Settings
•	Privacy Settings
•	Help Center
•	Contact Support
•	About Prophix
•	FAQ
•	Empty States
•	Loading States
•	Error States
•	Offline States
•	Success States
________________________________________
USER TYPES
Customer
Allow customers to:
•	Register
•	Login
•	Search professionals
•	Browse trades
•	View professional profiles
•	Save professionals
•	Request services
•	Post jobs
•	Compare quotations
•	Hire professionals
•	Message professionals
•	Track jobs
•	Make payments
•	Leave reviews
•	Manage settings
•	Manage profile
•	View invoices
•	View notifications
________________________________________
Professional
Allow professionals to:
•	Register
•	Verify identity
•	Verify trade
•	Upload certifications
•	Complete profile
•	Receive requests
•	Submit quotations
•	Accept jobs
•	Chat
•	Track projects
•	Manage availability
•	View earnings
•	Receive payments
•	Respond to reviews
•	Manage notifications
•	Manage settings
________________________________________
NAVIGATION
Use native mobile navigation.
Customer
Bottom Navigation
•	Home
•	Search
•	Jobs
•	Messages
•	Profile
________________________________________
Professional
Bottom Navigation
•	Dashboard
•	Jobs
•	Messages
•	Earnings
•	Profile
Use contextual navigation where appropriate.
________________________________________
LOCATION
Support the entire country.
Do NOT limit searches to Lagos.
Users should be able to search professionals across all Nigerian states and the FCT.
Allow filtering by:
•	State
•	City
•	Trade
•	Rating
•	Verification
•	Availability
•	Experience
•	Price Range
________________________________________
IMAGE REQUIREMENTS
Reuse image assets from the web application wherever possible.
If images are missing, generate realistic, high-quality images featuring Nigerian technical professionals that accurately match each trade.
Examples:
•	Electrician → Nigerian electrician installing or repairing an electrical panel
•	Plumber → Nigerian plumber repairing household plumbing
•	Mason → Nigerian bricklayer at a construction site
•	Carpenter → Nigerian carpenter working with timber
•	Solar Installer → Nigerian technician installing rooftop solar panels
•	Painter → Nigerian painter working on a residential or commercial building
Use authentic Nigerian environments and avoid generic stock imagery.
________________________________________
AUTHENTICATION
Create a complete authentication system.
Include:
•	Login
•	Registration
•	OTP Verification
•	Forgot Password
•	Reset Password
•	Phone Verification
•	Email Verification
•	Role Selection
•	Complete Profile
Below the Login button, include a Demo Login section.
Example:
Customer Demo
Email:
demo.customer@prophix.ng
Password:
Demo@1234
Professional Demo
Email:
demo.pro@prophix.ng
Password:
Demo@1234
Present this as a subtle informational card for testing and stakeholder demonstrations.
________________________________________
UX REQUIREMENTS
Ensure the application provides:
•	Fast navigation
•	Clear hierarchy
•	Accessible interactions (WCAG AA)
•	Consistent feedback
•	Skeleton loading
•	Empty states
•	Error handling
•	Success confirmations
•	Push notification support
•	Offline-friendly messaging where appropriate
•	Smooth transitions and animations
No dead ends.
Every action should lead naturally to the next step.
________________________________________
DELIVERABLES
Design the complete mobile application including:
1.	Mobile Information Architecture
2.	Mobile Site Map
3.	Customer User Flow
4.	Professional User Flow
5.	Complete Screen Inventory
6.	High-Fidelity Mobile UI
7.	Navigation System
8.	Reusable Component Library
9.	Interaction Specifications
10.	Wireframe-Level Layouts
11.	Prototype Connections
12.	State Management (Loading, Empty, Error, Success)
13.	Responsive Guidelines for Small and Large Phones
14.	Developer Handoff Notes
________________________________________
FINAL REQUIREMENTS
•	Do not redesign the product.
•	Use the completed web application as the source of truth for branding, functionality, business logic, and design language.
•	Use the approved mobile screen inventory as the minimum required functional scope.
•	Adapt every experience to native mobile UX best practices while preserving all functionality.
•	If multiple screens can be combined into a better mobile flow, explain the rationale and ensure no functionality is lost.
•	Maintain complete consistency across typography, colors, spacing, components, iconography, imagery, and interactions so the mobile application feels like a natural extension of the existing Prophix ecosystem.
The final output should be a cohesive, production-ready mobile application for both iOS and Android, ready for Figma prototyping, usability testing, developer handoff, and implementation.

