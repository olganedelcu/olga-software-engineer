import React from 'react';
import { graphql } from 'gatsby';
import Layout from '../components/layout';
import Feed from '../components/feed';
import Seo from '../components/seo';
import * as styles from '../components/blog.module.css';

const BlogPage = ({ data }) => {
  const posts = data.allHashnodePost.nodes.map(node => ({
    title: node.title,
    brief: node.brief,
    coverImage: node.coverImage?.url || "https://via.placeholder.com/150",
    url: node.url,
  }));

  return (
    <Layout>
      <div className={styles.container}>
        <div className={styles.heroHeader}>
          <h1 className={styles.mainTitle}>
            Building <span className={styles.highlight}>Digital Stories</span>
          </h1>
          <p className={styles.subtitle}>
            Thoughts on Software Engineering, Documentation, and Community
          </p>
        </div>
        <Feed posts={posts} isHomePage={false} />
      </div>
    </Layout>
  );
};

export const Head = () => <Seo title="Blog" />;

export const query = graphql`
  query {
    allHashnodePost {
      nodes {
        id
        title
        brief
        url
        coverImage {
          url
        }
      }
    }
  }
`;

export default BlogPage;