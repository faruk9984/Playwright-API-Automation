# Toffee Live - Comprehensive Test Plan

## Application Overview

Toffee Live is a streaming platform offering live TV channels, sports, movies, web series, and drama content. The application provides:

- **Live TV**: Access to multiple live television channels organized by category (Bangladeshi channels, sports, news, movies, entertainment, infotainment, kids)
- **Content Categories**: Navigation to Sports, Drama, Movies, and Web Series sections
- **User Authentication**: Sign in functionality for accessing premium features
- **Search Functionality**: Search for specific content
- **Premium Plans**: Information about subscription plans
- **Content Carousel**: Multiple scrollable content sections with previous/next navigation
- **Responsive Navigation**: Top navigation bar with quick access to major categories
- **Pagination**: Navigate through content pages
- **External Links**: Social media and app store links
- **Live Status Indicators**: Visual indicators for live content

## Test Scenarios

### 1. Navigation and Page Structure

#### 1.1 Home Page Load
**Steps:**
1. Navigate to https://toffeelive.com/
2. Wait for page to fully load
3. Verify all main navigation elements are visible

**Expected Results:**
- Page loads within 3 seconds
- Hero carousel displays featured content
- Navigation bar is sticky/visible at top
- All navigation links are clickable

#### 1.2 Main Navigation Links
**Steps:**
1. On home page, verify navigation links visible: Live TV, Sports, Drama, Movies, Web Series, Premium Plans
2. Click on "Live TV" link
3. Verify page navigates to /live route
4. Click browser back button
5. Navigate to home page
6. Click on "Sports" link
7. Verify page navigates to /categories/sports route
8. Click browser back button
9. Navigate to home page
10. Click on "Drama" link
11. Verify page navigates to /categories/drama route

**Expected Results:**
- Each navigation link works correctly
- Correct URL is loaded for each section
- Page content updates appropriately
- Navigation maintains consistent layout across pages

#### 1.3 Logo Click Navigation
**Steps:**
1. Navigate to any interior page (e.g., /live)
2. Click the Toffee logo in header
3. Verify navigation to home page (/en)

**Expected Results:**
- Logo is clickable
- Navigates back to home page
- Logo link works from any page

### 2. Live TV Section

#### 2.1 View Live TV Page
**Steps:**
1. From home page, click "Live TV" navigation link
2. Wait for page to load
3. Verify page displays "Live" heading

**Expected Results:**
- Live TV page loads successfully
- Content is organized into sections (Bangladeshi Channels, Sports Channels, News Channels, Movie Channels, Entertainment Channels, Infotainment, Kids)
- Each section displays thumbnail images of channels
- Sections are clearly labeled

#### 2.2 Live Channel Selection
**Steps:**
1. Navigate to Live TV page (/live)
2. Click on any live channel thumbnail (e.g., "Somoy TV")
3. Verify navigation to watch page

**Expected Results:**
- Channel link is clickable
- Clicking channel navigates to /watch/[channel-id] route
- Watch page loads with player or content information

#### 2.3 Channel Category Organization
**Steps:**
1. Navigate to Live TV page
2. Observe channel sections
3. Verify channels are grouped by category (Bangladeshi, Sports, News, Movies, Entertainment, Infotainment, Kids)

**Expected Results:**
- Channels are properly organized
- Each category displays relevant channels
- Category headings are clear and descriptive

#### 2.4 Live Status Indicators
**Steps:**
1. Navigate to Live TV page
2. Look for visual indicators on live channels

**Expected Results:**
- Live channels display status badges/indicators
- Indicators are visually distinct and clear

### 3. Content Carousel and Scrolling

#### 3.1 Home Page Carousel Navigation
**Steps:**
1. Navigate to home page
2. Locate carousel with content tiles
3. Click "Next" button on carousel
4. Verify carousel scrolls to show more content
5. Click "Previous" button
6. Verify carousel scrolls back

**Expected Results:**
- Next/Previous buttons are clickable
- Carousel content scrolls smoothly
- New content is displayed
- Pagination indicators update

#### 3.2 Carousel Pagination
**Steps:**
1. Navigate to home page
2. Locate pagination dots at bottom of carousel
3. Click on different page numbers (1, 2, 3, etc.)
4. Verify carousel displays corresponding page

**Expected Results:**
- Pagination buttons are clickable
- Clicking different page numbers shows different content
- Current page is visually highlighted

#### 3.3 Multiple Content Sections Scrolling
**Steps:**
1. Navigate to home page
2. Scroll down and locate multiple content sections (বাংলাদেশি চ্যানেল, কুরুলুস উসমান, ট্রেন্ডিং, etc.)
3. For each section, click "Next" button
4. Verify content carousel scrolls

**Expected Results:**
- Each content section has working scroll controls
- Content scrolls independently per section
- Multiple sections can be scrolled without affecting others

### 4. Content Browsing and Selection

#### 4.1 Content Tile Click
**Steps:**
1. Navigate to home page
2. Click on any content tile/thumbnail
3. Verify navigation to content page

**Expected Results:**
- Content tiles are clickable
- Clicking navigates to /watch/[content-id] or /series/[series-id] route
- Corresponding content page loads

#### 4.2 Featured Content Access
**Steps:**
1. Navigate to home page
2. Identify featured/advertised content in carousel
3. Click on featured content tile
4. Verify content page loads

**Expected Results:**
- Featured content is accessible
- Content pages load with details
- Player or content information displays

#### 4.3 Series Content with Seasons
**Steps:**
1. Navigate to home page
2. Find a series with multiple seasons (e.g., "Kurulus Osman | Season 4")
3. Click on series tile
4. Verify navigation includes season parameter in URL

**Expected Results:**
- Series pages load correctly
- URL includes season information
- Series content displays with season details

### 5. Search Functionality

#### 5.1 Search Button Access
**Steps:**
1. Navigate to home page
2. Click "Search" button in header
3. Verify search interface/modal opens

**Expected Results:**
- Search button is clickable
- Search interface opens or search input becomes active
- Search is ready for user input

#### 5.2 Search Query Entry
**Steps:**
1. Open search interface
2. Type a valid search term (e.g., "movie", "drama", "sports")
3. Press Enter or click search

**Expected Results:**
- Search accepts text input
- Search query is processed
- Search results are displayed

#### 5.3 Search Results Display
**Steps:**
1. Perform a search for popular content
2. Verify search results display relevant content

**Expected Results:**
- Search results page loads
- Results are relevant to search query
- Results are clickable and lead to content pages

### 6. User Authentication

#### 6.1 Sign In Button Access
**Steps:**
1. Navigate to home page
2. Click "Sign in" button in header
3. Verify sign in interface appears

**Expected Results:**
- Sign in button is visible and clickable
- Sign in modal/page opens
- Authentication form displays

#### 6.2 Sign In Form Validation
**Steps:**
1. Open sign in interface
2. Leave credentials empty
3. Attempt to submit form
4. Verify validation error displays

**Expected Results:**
- Form validates empty fields
- Error messages display for required fields
- Form does not submit without credentials

#### 6.3 Sign In with Invalid Credentials
**Steps:**
1. Open sign in interface
2. Enter invalid email/username
3. Enter invalid password
4. Click submit/sign in button
5. Verify error message

**Expected Results:**
- Invalid credentials are rejected
- Error message displays indicating authentication failure
- User remains on sign in page

#### 6.4 Sign In with Valid Credentials
**Steps:**
1. Open sign in interface
2. Enter valid user credentials
3. Click submit/sign in button
4. Verify authentication succeeds

**Expected Results:**
- Valid credentials are accepted
- User is authenticated
- Page redirects to home page or account page
- Sign in button changes to user profile/account button

### 7. Premium Plans

#### 7.1 Premium Plans Page Access
**Steps:**
1. Navigate to home page
2. Click "Premium Plans" link in navigation
3. Verify page navigates to /premium-plans

**Expected Results:**
- Premium Plans link is clickable
- Page loads with subscription plan information
- Premium plans are clearly displayed

#### 7.2 Premium Plans Display
**Steps:**
1. Navigate to Premium Plans page
2. Observe plan options

**Expected Results:**
- Multiple subscription tiers are displayed
- Plan features and pricing are visible
- Call-to-action buttons for purchasing are present

### 8. Footer Navigation and Links

#### 8.1 Footer Links Access
**Steps:**
1. Navigate to home page
2. Scroll to bottom to view footer
3. Click "About Us" link
4. Verify page navigates to /about
5. Go back to footer
6. Click "FAQ's" link
7. Verify page navigates to /faqs
8. Go back to footer
9. Click "Terms of Use" link
10. Verify page navigates to /terms-of-use
11. Go back to footer
12. Click "Privacy Policy" link
13. Verify page navigates to /privacy-policy
14. Go back to footer
15. Click "Creator's Policy" link
16. Verify page navigates to /creators-policy

**Expected Results:**
- All footer links are clickable
- Each link navigates to correct page
- Pages load successfully
- Navigation maintains footer visibility

#### 8.2 App Store Links
**Steps:**
1. Navigate to home page
2. Scroll to footer
3. Verify Google Play Store and Apple App Store links are present
4. Verify links point to correct app store pages

**Expected Results:**
- App store links are visible
- Links are properly formatted
- Links point to correct app pages in respective stores

#### 8.3 Social Media Links
**Steps:**
1. Navigate to home page
2. Scroll to footer
3. Verify social media links present: Facebook, YouTube, Instagram, TikTok
4. Click on each social media link
5. Verify navigation to correct social platform

**Expected Results:**
- All social media links are visible
- Links are clickable
- Each link opens correct social media profile
- Links open in new tab/window

#### 8.4 Contact Link
**Steps:**
1. Navigate to home page
2. Scroll to footer
3. Locate contact number (01911304121)
4. Verify contact information is displayed

**Expected Results:**
- Contact information is visible
- Phone number is displayed and clickable
- Clicking phone number initiates call (on mobile) or shows dial intent

### 9. Content Categories

#### 9.1 Drama Category
**Steps:**
1. Navigate to home page
2. Click "Drama" in navigation
3. Verify page navigates to /categories/drama
4. Verify drama content is displayed

**Expected Results:**
- Drama category page loads
- Page contains drama-related content
- Correct category heading displays

#### 9.2 Movies Category
**Steps:**
1. Navigate to home page
2. Click "Movies" in navigation
3. Verify page navigates to /categories/movies
4. Verify movie content is displayed

**Expected Results:**
- Movies category page loads
- Page contains movie-related content
- Correct category heading displays

#### 9.3 Web Series Category
**Steps:**
1. Navigate to home page
2. Click "Web Series" in navigation
3. Verify page navigates to /categories/web-series
4. Verify web series content is displayed

**Expected Results:**
- Web Series category page loads
- Page contains web series content
- Correct category heading displays

### 10. Content Watch Page

#### 10.1 Watch Page Load
**Steps:**
1. Navigate to any content tile
2. Click to open watch page
3. Verify watch page loads for selected content

**Expected Results:**
- Watch page loads successfully
- Content information displays
- Video player or placeholder loads
- Page URL matches clicked content ID

#### 10.2 Content Information Display
**Steps:**
1. Open a watch page
2. Verify content details display

**Expected Results:**
- Content title displays
- Content description or metadata displays
- Relevant information is visible

#### 10.3 Video Playback
**Steps:**
1. Open a watch page for live content
2. Verify video player loads or displays status

**Expected Results:**
- Video player loads or displays
- Player controls are accessible
- Content can be played (if available)

### 11. Responsive Design

#### 11.1 Home Page Responsiveness
**Steps:**
1. Navigate to home page
2. Resize browser window to different widths (mobile, tablet, desktop)
3. Verify content adapts to screen size

**Expected Results:**
- Content adapts to different screen sizes
- Navigation adjusts appropriately
- Carousels and content tiles reflow properly
- No horizontal scrolling on mobile (unless intentional)

#### 11.2 Navigation Responsiveness
**Steps:**
1. Test navigation links on different screen sizes
2. On mobile, verify navigation remains accessible

**Expected Results:**
- Navigation is accessible on all screen sizes
- Navigation doesn't overlap content
- Menu items are properly sized for interaction

#### 11.3 Footer Responsiveness
**Steps:**
1. Test footer on mobile, tablet, and desktop
2. Verify footer links are accessible

**Expected Results:**
- Footer adapts to screen size
- Footer links are clickable on all devices
- Footer text is readable

### 12. Performance and Loading

#### 12.1 Page Load Time
**Steps:**
1. Navigate to home page
2. Measure time until page is interactive
3. Navigate to Live TV page
4. Measure load time

**Expected Results:**
- Home page loads in under 3 seconds
- Interior pages load in under 2 seconds
- Content is visible quickly

#### 12.2 Image Loading
**Steps:**
1. Navigate to home page with content carousels
2. Verify all thumbnail images load
3. Scroll through carousel sections
4. Verify images load as carousel scrolls

**Expected Results:**
- Images load progressively
- No broken image placeholders
- Images display in correct aspect ratio

#### 12.3 Lazy Loading
**Steps:**
1. Navigate to home page
2. Scroll to bottom of page
3. Verify content sections load as scrolled into view

**Expected Results:**
- Content loads on demand as user scrolls
- Page performance remains responsive
- No unnecessary content loads above fold

### 13. Error Handling

#### 13.1 Invalid URL
**Steps:**
1. Navigate to https://toffeelive.com/invalid-route
2. Verify error or redirect response

**Expected Results:**
- Error page displays or redirects to home
- User can navigate back using provided links
- No broken page layout

#### 13.2 Content Not Found
**Steps:**
1. Navigate to watch page with invalid content ID
2. Verify appropriate error response

**Expected Results:**
- User is informed content not found
- Redirect to home or similar content provided
- User can navigate away easily

#### 13.3 Network Error Handling
**Steps:**
1. Simulate network disconnection
2. Refresh page
3. Verify error message or retry option displays

**Expected Results:**
- Error message displays
- User has option to retry
- Page doesn't hang or freeze

### 14. Accessibility

#### 14.1 Keyboard Navigation
**Steps:**
1. Navigate home page using Tab key only
2. Verify all interactive elements are reachable
3. Verify focus indicators are visible

**Expected Results:**
- All links and buttons are keyboard accessible
- Focus indicators are visible
- Tab order is logical

#### 14.2 Link Text
**Steps:**
1. Inspect all links on page
2. Verify links have descriptive text

**Expected Results:**
- Links have meaningful text (not "click here")
- Link purpose is clear from text alone

#### 14.3 Image Alt Text
**Steps:**
1. Inspect images on page
2. Verify images have alt text

**Expected Results:**
- All decorative images have empty alt text or aria-hidden
- Content images have descriptive alt text
- Alt text describes image purpose

### 15. Browser Compatibility

#### 15.1 Chrome Browser
**Steps:**
1. Navigate to home page in Chrome
2. Test major features (navigation, carousel, search)
3. Verify functionality works

**Expected Results:**
- All features work in Chrome
- Page renders correctly
- No console errors

#### 15.2 Firefox Browser
**Steps:**
1. Navigate to home page in Firefox
2. Test major features
3. Verify functionality works

**Expected Results:**
- All features work in Firefox
- Page renders correctly
- No console errors

#### 15.3 Safari Browser
**Steps:**
1. Navigate to home page in Safari
2. Test major features
3. Verify functionality works

**Expected Results:**
- All features work in Safari
- Page renders correctly
- No console errors

### 16. Session and State Management

#### 16.1 Page Refresh Persistence
**Steps:**
1. Navigate to a content page
2. Refresh browser page
3. Verify page content remains

**Expected Results:**
- Page state is maintained after refresh
- Content displays correctly
- No errors occur

#### 16.2 Browser Back/Forward
**Steps:**
1. Navigate to home page
2. Click on content link
3. Click browser back button
4. Verify return to home page
5. Click browser forward button
6. Verify return to content page

**Expected Results:**
- Browser navigation history works
- Pages load from history
- Page state is correct

### 17. Advertisement Handling

#### 17.1 Advertisement Display
**Steps:**
1. Navigate to home page
2. Scroll through content
3. Look for advertisement content

**Expected Results:**
- Advertisements display in designated areas
- Advertisements don't obstruct main content
- Advertisement links are clickable

#### 17.2 Advertisement Navigation
**Steps:**
1. Click on displayed advertisement (e.g., Meril ad)
2. Verify navigation to advertiser website

**Expected Results:**
- Advertisement link is clickable
- Clicking opens advertiser page
- Link opens in new tab

## Test Data Requirements

- Valid user account credentials (email/password)
- Invalid credentials for negative testing
- Multiple content types (live channels, movies, series)
- Various content IDs for testing watch pages
- Test user with premium and non-premium status

## Test Execution Notes

- Tests can be executed in any order unless otherwise specified
- Each test should start from a fresh/clean state
- Clear cookies and cache between test sessions if testing session management
- Verify console has no JavaScript errors during tests
- Network throttling can be applied to test performance under slow conditions
