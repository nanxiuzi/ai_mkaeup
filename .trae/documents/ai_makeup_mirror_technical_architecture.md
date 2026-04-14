## 1. Architecture Design
```mermaid
flowchart TD
    Frontend["Frontend (React)"] --> Backend["Backend (Express)"]
    Backend --> Database["Database (Supabase)"]
    Backend --> ExternalAPI["External AI Services"]
    Frontend --> SupabaseClient["Supabase Client SDK"]
    SupabaseClient --> Database
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: Express@4
- Database: Supabase (PostgreSQL)
- External Services: Facial recognition API, Makeup recommendation API

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page with camera feed and makeup styles |
| /tutorials | Step-by-step makeup tutorials |
| /profile | User profile and saved looks |
| /auth | Authentication (login/register) |

## 4. API Definitions
### 4.1 Backend API
| Endpoint | Method | Description | Request Body | Response |
|----------|--------|-------------|--------------|----------|
| /api/makeup/styles | GET | Get available makeup styles | N/A | `{ styles: [{ id: string, name: string, description: string, preview: string }] }` |
| /api/makeup/apply | POST | Apply makeup to image | `{ image: string, styleId: string, parameters: object }` | `{ result: string }` |
| /api/users/saved-looks | GET | Get user's saved looks | N/A | `{ looks: [{ id: string, name: string, styleId: string, parameters: object, createdAt: string }] }` |
| /api/users/saved-looks | POST | Save a makeup look | `{ name: string, styleId: string, parameters: object }` | `{ id: string }` |
| /api/users/saved-looks/:id | DELETE | Delete a saved look | N/A | `{ success: boolean }` |
| /api/users/preferences | GET | Get user preferences | N/A | `{ preferences: object }` |
| /api/users/preferences | PUT | Update user preferences | `{ preferences: object }` | `{ success: boolean }` |

### 4.2 TypeScript Types
```typescript
// User types
interface User {
  id: string;
  email: string;
  isPremium: boolean;
  createdAt: string;
}

// Makeup style types
interface MakeupStyle {
  id: string;
  name: string;
  description: string;
  preview: string;
  isPremium: boolean;
}

// Saved look types
interface SavedLook {
  id: string;
  userId: string;
  name: string;
  styleId: string;
  parameters: object;
  createdAt: string;
}

// User preferences types
interface UserPreferences {
  userId: string;
  skinType: string;
  faceShape: string;
  preferredColors: string[];
  createdAt: string;
  updatedAt: string;
}
```

## 5. Server Architecture Diagram
```mermaid
flowchart TD
    Client["Frontend Client"] --> Controller["API Controller"]
    Controller --> Service["Business Logic Service"]
    Service --> Repository["Data Access Repository"]
    Repository --> Database["Supabase Database"]
    Service --> ExternalAPI["External AI Services"]
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    USER ||--o{ SAVED_LOOK : has
    USER ||--o{ USER_PREFERENCE : has
    MAKEUP_STYLE ||--o{ SAVED_LOOK : referenced_by

    USER {
        string id PK
        string email UK
        boolean isPremium
        timestamp createdAt
        timestamp updatedAt
    }

    MAKEUP_STYLE {
        string id PK
        string name
        string description
        string preview
        boolean isPremium
        timestamp createdAt
        timestamp updatedAt
    }

    SAVED_LOOK {
        string id PK
        string userId FK
        string styleId FK
        string name
        json parameters
        timestamp createdAt
    }

    USER_PREFERENCE {
        string id PK
        string userId FK
        string skinType
        string faceShape
        json preferredColors
        timestamp createdAt
        timestamp updatedAt
    }
```

### 6.2 Data Definition Language
```sql
-- Create users table
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  is_premium BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create makeup_styles table
CREATE TABLE makeup_styles (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  preview VARCHAR(255),
  is_premium BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create saved_looks table
CREATE TABLE saved_looks (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  style_id UUID REFERENCES makeup_styles(id),
  name VARCHAR(255) NOT NULL,
  parameters JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_preferences table
CREATE TABLE user_preferences (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) UNIQUE,
  skin_type VARCHAR(50),
  face_shape VARCHAR(50),
  preferred_colors JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_saved_looks_user_id ON saved_looks(user_id);
CREATE INDEX idx_user_preferences_user_id ON user_preferences(user_id);

-- Insert initial makeup styles
INSERT INTO makeup_styles (id, name, description, preview, is_premium) VALUES
  ('123e4567-e89b-12d3-a456-426614174000', 'Natural', 'Light, everyday makeup look', 'natural-preview.jpg', false),
  ('123e4567-e89b-12d3-a456-426614174001', 'Glam', 'Bold, dramatic makeup for special occasions', 'glam-preview.jpg', false),
  ('123e4567-e89b-12d3-a456-426614174002', 'Office', 'Professional, polished look', 'office-preview.jpg', false),
  ('123e4567-e89b-12d3-a456-426614174003', 'Date Night', 'Romantic, alluring makeup', 'date-night-preview.jpg', true),
  ('123e4567-e89b-12d3-a456-426614174004', 'Party', 'Fun, vibrant makeup for celebrations', 'party-preview.jpg', true);

-- Grant permissions
GRANT SELECT ON makeup_styles TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON users, saved_looks, user_preferences TO authenticated;
```