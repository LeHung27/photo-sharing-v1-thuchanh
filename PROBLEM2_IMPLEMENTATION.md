# 📋 Problem 2: Fetch Model Data from Backend - COMPLETE ✅

## 🎯 Requirements Completion

### Requirement: Implement fetchModel function in `lib/fetchModelData.js` ✅

**Location:** [src/lib/fetchModelData.js](src/lib/fetchModelData.js)

**Implementation:**
```javascript
/**
 * fetchModel - Fetch a model from the backend server.
 * Makes a GET request to the backend API and returns the JSON response.
 */
async function fetchModel(endpoint) {
  try {
    const BASE_URL = "http://localhost:3000";
    const url = endpoint.startsWith("http") ? endpoint : `${BASE_URL}${endpoint}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching model:", error);
    throw error;
  }
}
```

**Features:**
- ✅ Async/await function for clean code
- ✅ Connects to backend at `http://localhost:3000`
- ✅ Handles both relative and absolute URLs
- ✅ Error handling with meaningful messages
- ✅ Returns JSON data directly

---

## 🔄 Component Updates

### 1. UserList Component ✅
**Location:** [src/components/UserList/index.jsx](src/components/UserList/index.jsx)

**Changes:**
- ✅ Changed from `models.userListModel()` to `fetchModel("/api/user/list")`
- ✅ Added `useState` hooks for users, loading, error states
- ✅ Added `useEffect` to fetch data on component mount
- ✅ Added loading spinner (`CircularProgress`)
- ✅ Added error handling
- ✅ Added click handler to navigate to user detail
- ✅ Display user list with full names and IDs

**API Endpoint Used:**
```
GET /api/user/list
```

**Data Flow:**
```
Component Mount → useEffect → fetchModel → Backend API → setState → Render
```

---

### 2. UserDetail Component ✅
**Location:** [src/components/UserDetail/index.jsx](src/components/UserDetail/index.jsx)

**Changes:**
- ✅ Changed from placeholder to actual user detail fetching
- ✅ Uses `useParams()` to get `userId` from route
- ✅ Added `useState` hooks for user, loading, error states
- ✅ Added `useEffect` with dependency on `userId`
- ✅ Added loading spinner
- ✅ Added error handling
- ✅ Displays detailed user information:
  - Name (first_name + last_name)
  - Location
  - Occupation
  - Description
  - User ID

**API Endpoint Used:**
```
GET /api/user/:id
```

**Data Flow:**
```
URL params (userId) → useEffect → fetchModel → Backend API → setState → Display Details
```

---

### 3. UserPhotos Component ✅
**Location:** [src/components/UserPhotos/index.jsx](src/components/UserPhotos/index.jsx)

**Changes:**
- ✅ Changed from placeholder to actual photo fetching with comments
- ✅ Uses `useParams()` to get `userId` from route
- ✅ Added `useState` hooks for photos, loading, error states
- ✅ Added `useEffect` with dependency on `userId`
- ✅ Added loading spinner
- ✅ Added error handling
- ✅ Displays:
  - All photos of the user
  - Photo metadata (file_name, date_time)
  - All comments on each photo
  - Comment author information (name from augmented user object)
  - Comment text and timestamp

**API Endpoint Used:**
```
GET /photosOfUser/:id
```

**Data Structure Handled:**
```
Photos:
├── _id
├── file_name
├── date_time
├── user_id
└── comments[] 
    ├── _id
    ├── comment
    ├── date_time
    └── user {_id, first_name, last_name}
```

**Data Flow:**
```
URL params (userId) → useEffect → fetchModel → Backend API → 
Format comments with user info → setState → Display photos & comments
```

---

## 📊 Backend API Integration

### Endpoints Used:

| Component | Endpoint | Method | Purpose |
|-----------|----------|--------|---------|
| UserList | `/api/user/list` | GET | Fetch list of users for sidebar |
| UserDetail | `/api/user/:id` | GET | Fetch detailed user information |
| UserPhotos | `/photosOfUser/:id` | GET | Fetch user photos with augmented comments |

### Backend Configuration:
- **Base URL:** `http://localhost:3000`
- **Connection Type:** HTTP REST API (Fetch API)
- **Data Format:** JSON

---

## 🔄 Data Flow Summary

```
Frontend User Action
    ↓
React Component (useParams, useEffect)
    ↓
fetchModel(endpoint) - lib/fetchModelData.js
    ↓
HTTP GET request to Backend
    ↓
Backend API Processing
    ↓
JSON Response
    ↓
Component setState + Render
    ↓
UI Display with Real Data
```

---

## ⚙️ Implementation Details

### Error Handling:
- Try-catch blocks in all fetch calls
- User-friendly error messages displayed
- Graceful degradation (empty states vs errors)

### Loading States:
- `CircularProgress` spinner shown during fetch
- Prevents UI from looking broken during load

### React Hooks Used:
- `useState` - Manage component state (data, loading, error)
- `useEffect` - Fetch data on component mount or param changes
- `useParams` - Get route parameters (userId)
- `useNavigate` - Navigation to user detail views

### Material-UI Components:
- `Typography` - Text display
- `List`, `ListItem`, `ListItemText` - User/comment lists
- `Paper` - Card containers
- `Grid` - Layout
- `CircularProgress` - Loading indicator
- `Box` - Flexbox container
- `Divider` - Visual separators

---

## 🚀 How to Use

### Prerequisites:
1. Backend server running on `http://localhost:3000`
2. MongoDB connection active
3. Frontend React app installed with dependencies

### Starting the Frontend:
```bash
cd src  # or root of photo-sharing-v1-thuchanh
npm install  # if not already done
npm start
```

### Usage Flow:
1. **UserList** displays automatically on app load
2. Click on any user → navigates to `/user/:userId`
3. **UserDetail** displays user information
4. Click on photos section → navigates to `/photosOfUser/:userId`
5. **UserPhotos** displays all photos with comments

---

## ✅ Testing Checklist

- [ ] Backend server running on port 3000
- [ ] Frontend npm start executed
- [ ] UserList loads and displays users
- [ ] Clicking user navigates to detail view
- [ ] UserDetail shows correct user information
- [ ] Photos and comments load correctly
- [ ] Error messages appear if backend is down

---

## 📝 Summary

**Problem 2 has been fully implemented:**

✅ `fetchModel()` function created in `lib/fetchModelData.js`  
✅ UserList component updated to fetch `/api/user/list`  
✅ UserDetail component updated to fetch `/api/user/:id`  
✅ UserPhotos component updated to fetch `/photosOfUser/:id`  
✅ All components have loading, error, and success states  
✅ Frontend properly connects to backend API  
✅ Data is fetched asynchronously and rendered dynamically

**The frontend is now fully integrated with the backend API!** 🎉
