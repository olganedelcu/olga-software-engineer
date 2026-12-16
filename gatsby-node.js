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

  const FEED_URL = 'https://olgaconstantina.hashnode.dev/rss.xml';

  const decode = (str = '') =>
    str
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#x27;|&#39;/g, "'")
      .trim();

  const getTag = (xml, tag) => {
    const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
    return match ? decode(match[1]) : '';
  };

  try {
    const response = await fetch(FEED_URL);

    if (!response.ok) {
      console.error(`Failed to fetch Hashnode RSS feed: ${response.status}`);
      return;
    }

    const xml = await response.text();
    const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];

    items.forEach((item) => {
      const url = getTag(item, 'link');
      const cover = item.match(/<enclosure[^>]*url="([^"]+)"/);

      const node = {
        title: getTag(item, 'title'),
        brief: getTag(item, 'description'),
        url,
        slug: url.split('/').filter(Boolean).pop(),
        coverImage: cover ? { url: cover[1] } : null,
      };

      createNode({
        ...node,
        id: createNodeId(`HashnodePost-${url}`),
        parent: null,
        children: [],
        internal: {
          type: 'HashnodePost',
          contentDigest: createContentDigest(node),
        },
      });
    });

    console.log(`✅ Fetched ${items.length} blog posts from Hashnode`);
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
