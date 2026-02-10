exports.handler = async (event, context) => {
  // Get API Key from environment variable
  const API_KEY = process.env.YOUTUBE_API_KEY;

  // Get query parameters
  const { q, maxResults } = event.queryStringParameters;

  // Build YouTube API URL
  const API_URL = `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&part=snippet&q=${q}&type=video&maxResults=${maxResults}`;

  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ error: "Failed to fetch YouTube data" }),
    };
  }
};
