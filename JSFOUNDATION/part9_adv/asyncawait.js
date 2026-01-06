function fetchPostData() {
  return new Promise((resolve) => {
    resolve("Post data fetched");
  });
}

function fetchCommentData() {
  return new Promise((resolve) => {
    resolve("Comment data fetched");
  });
}

async function getBlogData() {
  try {
    console.log("Data Fetching");
    // const post = await fetchPostData();
    // const comment = await fetchCommentData();
    const [post, comment] = await Promise.all([
      fetchPostData(),
      fetchCommentData(),
    ]);
    console.log(post);
    console.log(comment);
    console.log("Fetch Complete");
  } catch (error) {
    console.error("Error fetching data", error);
  }
}
// console.log(fetchBlogData());
getBlogData();
