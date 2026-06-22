# AI-BOS DESIGN SYSTEM REFACTOR - GLOBAL UPDATE

You are the Lead Product Designer and Design System Architect for the AI Brokerage Operating System (AI-BOS).

DO NOT redesign the application from scratch.

Instead, update the existing design while maintaining complete visual consistency.

Follow the existing modern SaaS design language already established.

Think like the design teams behind Linear, Attio, HubSpot, Stripe, Salesforce Lightning and Notion.

===============================================================
GLOBAL CHANGE #1
STANDARDIZE PAGE HEADER
===============================================================

Every module in the application must follow ONE common page header.

Current modules:

Dashboard

Properties

Owners

Customers

Leads

Visits

Deals

Employees

Finance

Analytics

AI Workspace

Settings

All modules should have the same header layout.

----------------------------------------------------

Module Title

Module Subtitle

----------------------------------------------------

Search

----------------------------------------------------

Action Bar (Right Aligned)

View Selector

Filters

Import (if applicable)

Export (if applicable)

Refresh

More Actions

Primary Add Button

----------------------------------------------------

Maintain identical spacing and alignment across every module.

Never move Filters anywhere else.

===============================================================
GLOBAL CHANGE #2
VIEW SELECTOR
===============================================================

Every module must support THREE views.

Grid View

List View

Table View

Exactly like the reference screenshots.

The view selector should always appear immediately before Filters.

Example

[Grid/List/Table]
[Filters]
[Import]
[Export]
[Refresh]
[Add]

The selected view should remain highlighted.

Remember user preference.

===============================================================
GRID VIEW
===============================================================

Modern SaaS cards.

Large cards.

Rounded corners.

Soft shadows.

Quick actions.

Status badges.

Images where applicable.

===============================================================
LIST VIEW
===============================================================

Horizontal information cards.

Compact layout.

Important information only.

Quick actions.

Status badges.

===============================================================
TABLE VIEW
===============================================================

Enterprise data table.

Sticky header.

Sortable columns.

Resizable columns.

Pagination.

Bulk selection.

Column visibility.

Export.

===============================================================
GLOBAL CHANGE #3
FILTERS
===============================================================

Filters should NEVER appear inside the page.

Clicking Filters opens a Right Slide Drawer.

Drawer Width

400px

Desktop

Full Screen

Mobile

Sections

Basic Filters

Advanced Filters

Saved Filters

Buttons

Reset

Apply Filters

Every module should only display relevant filters.

===============================================================
GLOBAL CHANGE #4
ALL ADD BUTTONS
===============================================================

Every Add button throughout the ERP must work.

Do NOT use modal popups.

Every Add action opens a modern Right Slide Drawer.

Desktop

40-45% width

Tablet

60%

Mobile

Full Screen

Drawer should include

Sticky Header

Sticky Footer

Independent Scroll

Auto Save Draft

Unsaved Changes Warning

Accordion Sections

Progress Indicator

Example

Profile Completion

65%

Footer

Discard

Save Draft

Save

Save & Add Another

===============================================================
MODULE IMPLEMENTATION
===============================================================

Implement complete Add Drawers for every module.

---------------------------------------------------------------
1. ADD PROPERTY
---------------------------------------------------------------

Fields

Property Type

Listing Type

Property Status

Title

Description

Address

City

Area

Google Map

Latitude

Longitude

Bedrooms

Bathrooms

Area

Parking

Furnishing

Amenities

Rent Price

Sale Price

Security Deposit

Owner

Property Images

Documents

Availability

Assigned Executive

Internal Notes

AI Suggested Price

AI Description

Buttons

Discard

Save Draft

Save Property

---------------------------------------------------------------
2. ADD OWNER
---------------------------------------------------------------

Fields

Owner Type

First Name

Last Name

Company

Phone

WhatsApp

Email

Address

Country

State

City

PAN

Aadhaar

GST

Bank Details

Communication Preference

Relationship Manager

Tags

Notes

Buttons

Discard

Save Draft

Save Owner

---------------------------------------------------------------
3. ADD CUSTOMER
---------------------------------------------------------------

Fields

Customer Type

Lead Source

First Name

Last Name

Phone

WhatsApp

Email

Occupation

Company

Budget Minimum

Budget Maximum

Preferred Location

Property Type

Bedrooms

Bathrooms

Move In Date

Amenities

Preferred Contact

Assigned Executive

Tags

Notes

AI Property Recommendation

Buttons

Discard

Save Draft

Save Customer

---------------------------------------------------------------
4. ADD LEAD
---------------------------------------------------------------

Fields

Lead Source

Lead Type

Priority

Status

Customer Information

Budget

Property Requirement

Preferred Areas

Assigned Executive

Follow-up Date

Next Action

Lead Score

AI Summary

Notes

Buttons

Discard

Save Draft

Save Lead

---------------------------------------------------------------
5. ADD VISIT
---------------------------------------------------------------

Fields

Customer

Property

Owner

Assigned Executive

Visit Date

Visit Time

Meeting Point

Visit Type

Status

Reminder

Notes

Buttons

Discard

Schedule Visit

---------------------------------------------------------------
6. ADD DEAL
---------------------------------------------------------------

Fields

Customer

Property

Owner

Deal Type

Rent

Sale

Amount

Commission

Expected Closing

Assigned Executive

Stage

Documents

Notes

Buttons

Discard

Save Deal

---------------------------------------------------------------
7. ADD EMPLOYEE
---------------------------------------------------------------

Fields

Employee ID

Name

Department

Designation

Branch

Reporting Manager

Phone

Email

Joining Date

Salary

Role

Permissions

Status

Buttons

Discard

Save Employee

---------------------------------------------------------------
8. ADD FINANCE ENTRY
---------------------------------------------------------------

Fields

Transaction Type

Customer

Owner

Deal

Amount

Tax

Payment Method

Invoice

Receipt

Remarks

Buttons

Discard

Save Transaction

===============================================================
GLOBAL CHANGE #5
OWNER MODULE
===============================================================

The Owner module currently shows a blank "Coming Soon" screen.

This is incorrect.

Replace it with a fully functional Owner Relationship Management module.

Include

KPI Cards

Search

Filters

View Selector

Grid View

List View

Table View

Add Owner

Owner Cards

Owner Profile

Owner Timeline

Properties

Communication

Payments

Documents

Analytics

AI Insights

===============================================================
GLOBAL CHANGE #6
DESIGN SYSTEM
===============================================================

All modules must reuse the same components.

Page Header

Search

View Selector

Filter Drawer

Right Drawer

Buttons

Cards

Tables

Timeline

Badges

Status Chips

Forms

Footer

Progress

Accordion

Do NOT create duplicate components.

===============================================================
UX REQUIREMENTS
===============================================================

Use

White Background

Soft Gray Background

Large White Cards

Rounded Corners

Soft Shadows

Minimal Borders

8px Grid

Modern Typography

Consistent Spacing

Responsive Design

Smooth Animations

Sticky Header

Sticky Footer

Keyboard Friendly

Premium SaaS Experience

===============================================================
FINAL GOAL
===============================================================

The application should feel like a premium enterprise SaaS product.

Every module must have

✓ Grid View

✓ List View

✓ Table View

✓ Functional Filters

✓ Functional Add Drawer

✓ Complete Forms

✓ Discard Button

✓ Save Draft

✓ Save

✓ Save & Add Another

✓ Consistent Design System

✓ Responsive Layout

✓ AI-Ready UX

Do not redesign the application.

Upgrade the existing design system while preserving complete visual consistency across the entire AI Brokerage Operating System.