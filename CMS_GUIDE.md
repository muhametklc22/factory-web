# CMS Implementation Guide

You now have a fully functional Content Management System (CMS) that allows you to control almost every aspect of your corporate website from the Admin Panel.

## 1. Global Settings
- **Location**: `Admin > Genel Ayarlar`
- **Features**: 
  - Change Site Name, Slogan, Language, and Copyright text.
  - Manage SEO (Meta titles, descriptions, keywords).
  - Update Contact Information (Address, Phone, Email) - instantly reflects on Footer and Contact page.
  - Manage Social Media links (Facebook, Twitter, LinkedIn, Instagram).

## 2. Dynamic Content Management
- **Location**: `Admin > İçerik Yönetimi`
- **Modules**:
  - **Menu**: Add, edit, delete, and reorder navigation links (including active/passive state).
  - **Hero / Slider**: Manage the main slider images, titles, descriptions, and CTA buttons.
  - **About Us**: Update the "Hakkımızda" section title, text, and image.
  - **Statistics**: Add/Edit key statistics (Numbers, Icons, Labels) with visibility toggle.
  - **Processes**: Manage the "How We Work" steps (Title, Description, Icon).
  - **Testimonials**: Add customer reviews (Name, Role, Company, Text).
  - **CTA**: Manage the "Call to Action" section at the bottom of the home page.

## 3. Communication & Users
- **Inbox (`Admin > Gelen Kutusu`)**: View messages sent from the Frontend Contact Form. You can mark them as read or delete them.
- **Users (`Admin > Kullanıcılar`)**: Manage Admin panel users (Add, Edit, Delete, Roles: Admin/Editor).

## 4. Frontend Integration
All frontend pages (`Home`, `Contact`, `Navbar`, `Footer`) are now fully dynamic. They fetch data from the backend instantly.
- **Contact Page**: Now submits real messages to the `messages` endpoint which you can view in the Inbox.

## How to Run
1. Start the backend: `npx json-server db.json --port 3000`
2. Start the frontend: `npm run dev` (or `npm run build`)
