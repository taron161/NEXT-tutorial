// async function postMessageFromApi() {
//   const res = await fetch(`${process.env.NEXT_URL}/api/hello`, {
//     method: 'POST',
//     headers: {
//       'Content-type': 'application/json'
//     },
//     body: JSON.stringify({name: "Taron"}),
//   });
//   return res.json();
// }

// const PostExample =  async () => {
//   const {message} = await postMessageFromApi();
//   return (
//     <section className="content">
//       <h2 className="section-title"> Post request</h2>
//       <p>
//         message - {message};
//       </p>
//     </section>
//   );
// };

const PostExample = () => {
  return (
    <section className="content">
      <h2 className="section-title"> Post request</h2>
      <p>
        message - POST
      </p>
    </section>
  );
};

export  default PostExample;
