/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-node/
 */

/**
 * @type {import('gatsby').GatsbyNode['sourceNodes']}
 */
exports.sourceNodes = async ({ actions, createNodeId, createContentDigest }) => {
  const { createNode } = actions;

  const query = `
    {
      publication(host: "olgaconstantina.hashnode.dev") {
        posts(first: 20) {
          edges {
            node {
              id
              title
              brief
              slug
              url
              coverImage {
                url
              }
            }
          }
        }
      }
    }
  `;

  try {
    const response = await fetch('https://api.hashnode.com/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': process.env.HASHNODE_TOKEN || '',
      },
      body: JSON.stringify({ query }),
    });

    const data = await response.json();

    if (data.errors) {
      console.error('GraphQL errors:', data.errors);
      return;
    }

    if (!data.data || !data.data.publication) {
      console.error('No publication data found');
      return;
    }

    // Create nodes for each blog post
    data.data.publication.posts.edges.forEach(({ node }) => {
      createNode({
        ...node,
        id: createNodeId(`HashnodePost-${node.id}`),
        parent: null,
        children: [],
        internal: {
          type: 'HashnodePost',
          contentDigest: createContentDigest(node),
        },
      });
    });

    console.log(`✅ Fetched ${data.data.publication.posts.edges.length} blog posts from Hashnode`);
  } catch (error) {
    console.error('Error fetching Hashnode blog posts:', error);
  }
};

/**
 * @type {import('gatsby').GatsbyNode['createPages']}
 */
exports.createPages = async ({ actions }) => {
  const { createPage } = actions
  createPage({
    path: "/using-dsg",
    component: require.resolve("./src/templates/using-dsg.js"),
    context: {},
    defer: true,
  })
}
