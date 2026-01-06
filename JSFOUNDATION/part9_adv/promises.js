function FetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let success = true;
      if (success) {
        resolve("Data is fetched successfully");
      } else {
        reject("Error in data fetching");
      }
    }, 3000);
  });
}

FetchData()
  .then((data) => console.log(data))
  .catch((error) => console.log(error));
