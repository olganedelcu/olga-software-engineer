import React from 'react';
import * as styles from './blog.module.css';

const Feed = ({ posts = [], isHomePage = false }) => {
    return (
        <section className={`${styles.feedContainer} ${isHomePage ? styles.homepageFeed : ''}`}>
            <div className={styles.postsGrid}>
                {posts.map((post, index) => (
                    <article key={index} className={styles.postCard}>
                        <img
                            src={post.coverImage}
                            alt={post.title}
                            className={styles.postImage}
                        />
                        <div className={styles.postContent}>
                            <h3 className={styles.postTitle}>
                                <a
                                    href={post.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.postLink}
                                >
                                    {post.title}
                                </a>
                            </h3>
                            <p className={styles.postExcerpt}>{post.brief}</p>
                            <a
                                href={post.url}
                                className={styles.readMore}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Read More
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </a>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Feed;