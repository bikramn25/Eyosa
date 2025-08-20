-- Create tables for EYoSA application

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    content TEXT NOT NULL,
    excerpt TEXT,
    category VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'draft',
    author_id INTEGER REFERENCES users(id),
    featured_image VARCHAR(255),
    published_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Pages table
CREATE TABLE IF NOT EXISTS pages (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    content TEXT NOT NULL,
    meta_description TEXT,
    status VARCHAR(20) DEFAULT 'draft',
    author_id INTEGER REFERENCES users(id),
    published_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Newsletter subscribers table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id SERIAL PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    status VARCHAR(20) DEFAULT 'active',
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'unread',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Members table
CREATE TABLE IF NOT EXISTS members (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    organization VARCHAR(100),
    membership_type VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO users (username, email, password_hash, role) VALUES 
('admin', 'admin@eyosa.org', '$2b$10$example_hash', 'admin'),
('editor', 'editor@eyosa.org', '$2b$10$example_hash', 'editor')
ON CONFLICT (email) DO NOTHING;

INSERT INTO blog_posts (title, slug, content, excerpt, category, status, author_id) VALUES 
('Sustainable Farming Practices for 2024', 'sustainable-farming-2024', 'Content about sustainable farming...', 'Exploring the latest sustainable farming techniques...', 'SUSTAINABILITY', 'published', 1),
('Youth Engagement in Agriculture', 'youth-engagement-agriculture', 'Content about youth engagement...', 'How young farmers are changing the agricultural landscape...', 'YOUTH PROGRAMS', 'draft', 1),
('Digital Innovation in Farming', 'digital-innovation-farming', 'Content about digital innovation...', 'The role of technology in modern agriculture...', 'TECHNOLOGY', 'published', 1)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO pages (title, slug, content, status, author_id) VALUES 
('Home', 'home', 'Welcome to EYoSA - Empowering Youth in Sustainable Agriculture', 'published', 1),
('About Us', 'about', 'Learn more about our mission and vision...', 'published', 1),
('Programs', 'programs', 'Discover our various programs and initiatives...', 'draft', 1),
('Membership', 'membership', 'Join our community of young agricultural leaders...', 'published', 1),
('Contact', 'contact', 'Get in touch with us...', 'published', 1)
ON CONFLICT (slug) DO NOTHING;