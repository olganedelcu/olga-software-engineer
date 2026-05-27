const fetchHashnodeBlogFeed = async (first = 10, after = null) => {
  const query = `
    {
      publication(host: "olgaconstantina.hashnode.dev") {
        posts(first: ${first}${after ? `, after: "${after}"` : ''}) {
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
          pageInfo {
            hasNextPage
            endCursor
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

    if (!response.ok) {
      console.error('HTTP Error:', response.status, response.statusText);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    if (data.errors) {
      console.error('GraphQL errors:', data.errors);
      throw new Error(data.errors[0]?.message || 'GraphQL query failed');
    }

    if (!data.data || !data.data.publication) {
      console.error('No publication data found:', data);
      throw new Error('No publication data returned from API');
    }

    return data.data.publication.posts;
  } catch (error) {
    console.error('Error fetching Hashnode blog posts:', error.message);
    throw error;
  }
};

export default fetchHashnodeBlogFeed;
