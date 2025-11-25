import { client, urlFor } from './sanity.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log('Blog.js: DOMContentLoaded');
    const blogGrid = document.getElementById('blog-grid');
    const postContent = document.getElementById('post-content');
    const homeBlogGrid = document.getElementById('home-blog-grid');

    console.log('Elements found:', { blogGrid, postContent, homeBlogGrid });

    if (!blogGrid && !postContent && !homeBlogGrid) {
        console.log('No blog containers found, exiting.');
        return;
    }

    // Fetch posts from Sanity
    // Query to get all posts
    const query = `*[_type == "post"] | order(publishedAt desc) {
        _id,
        title,
        slug,
        publishedAt,
        excerpt,
        mainImage,
        body
    }`;

    console.log('Fetching posts from Sanity...');
    client.fetch(query)
        .then(posts => {
            console.log('Posts fetched:', posts.length);
            if (blogGrid) {
                renderBlogList(posts);
            } else if (postContent) {
                renderBlogPost(posts);
            } else if (homeBlogGrid) {
                console.log('Rendering home blog list...');
                renderHomeBlogList(posts, homeBlogGrid);
            }
        })
        .catch(error => {
            console.error('Error fetching posts:', error);
            const container = blogGrid || postContent || homeBlogGrid;
            if (container) {
                container.innerHTML = `<p>Error loading articles: ${error.message}</p>`;
            }
        });
});

function renderHomeBlogList(posts, container) {
    container.innerHTML = '';

    // Take only the first 3 posts
    const recentPosts = posts.slice(0, 3);

    if (recentPosts.length === 0) {
        container.innerHTML = '<p>No articles found.</p>';
        return;
    }

    recentPosts.forEach(post => {
        const card = document.createElement('article');
        card.className = 'blog-card fade-in-up';

        const imageUrl = post.mainImage ? urlFor(post.mainImage).width(600).url() : 'assets/logo.png';
        const date = new Date(post.publishedAt).toLocaleDateString();

        card.innerHTML = `
            <div class="blog-image">
                <img src="${imageUrl}" alt="${post.title}">
            </div>
            <div class="blog-content">
                <div class="blog-date">${date}</div>
                <h3><a href="blog-post.html?slug=${post.slug.current}">${post.title}</a></h3>
                <p>${post.excerpt ? post.excerpt.substring(0, 100) + '...' : ''}</p>
                <a href="blog-post.html?slug=${post.slug.current}" class="read-more">Read Article &rarr;</a>
            </div>
        `;

        container.appendChild(card);
    });
}

function renderBlogList(posts) {
    const blogGrid = document.getElementById('blog-grid');
    blogGrid.innerHTML = '';

    if (posts.length === 0) {
        blogGrid.innerHTML = '<p>No articles found.</p>';
        return;
    }

    posts.forEach(post => {
        const card = document.createElement('article');
        card.className = 'blog-card fade-in-up';

        const imageUrl = post.mainImage ? urlFor(post.mainImage).width(600).url() : 'assets/logo.png';
        const date = new Date(post.publishedAt).toLocaleDateString();

        card.innerHTML = `
            <div class="blog-image">
                <img src="${imageUrl}" alt="${post.title}">
            </div>
            <div class="blog-content">
                <div class="blog-date">${date}</div>
                <h3><a href="blog-post.html?slug=${post.slug.current}">${post.title}</a></h3>
                <p>${post.excerpt}</p>
                <a href="blog-post.html?slug=${post.slug.current}" class="read-more">Read Article &rarr;</a>
            </div>
        `;

        blogGrid.appendChild(card);
    });
}

function renderBlogPost(posts) {
    const postContent = document.getElementById('post-content');
    const urlParams = new URLSearchParams(window.location.search);
    const slug = urlParams.get('slug');

    const post = posts.find(p => p.slug.current === slug);

    if (post) {
        document.title = `${post.title} | Pro Vision Air`;

        const imageUrl = post.mainImage ? urlFor(post.mainImage).width(1200).url() : 'assets/logo.png';
        const date = new Date(post.publishedAt).toLocaleDateString();

        // Simple portable text renderer (for basic paragraphs)
        // For full support, we'd need a library like @portabletext/to-html
        // For now, we'll just map blocks to paragraphs
        const bodyContent = post.body ? post.body.map(block => {
            if (block._type === 'block' && block.children) {
                const text = block.children.map(child => child.text).join('');
                return `<p>${text}</p>`;
            }
            return '';
        }).join('') : '';

        postContent.innerHTML = `
            <header class="post-header">
                <div class="post-meta">${date}</div>
                <h1>${post.title}</h1>
            </header>
            <div class="post-image-hero">
                <img src="${imageUrl}" alt="${post.title}">
            </div>
            <div class="post-body">
                ${bodyContent}
            </div>
        `;
    } else {
        postContent.innerHTML = '<h2>Article not found</h2><p>The article you are looking for does not exist.</p>';
    }
}
