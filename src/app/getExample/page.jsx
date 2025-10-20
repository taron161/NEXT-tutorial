// async function getMessageFromApi() {
//   const res = await fetch(`${process.env.NEXT_URL}/api/hello`);
//   return res.json();
// }

// const GetExample =  async () => {
//   const {message} = await getMessageFromApi();
//   return (
//     <section className="content">
//       <h2 className="section-title"> Get request</h2>
//       <p>
//         message - {message};
//       </p>
//     </section>
//   );
// };

const GetExample = () => {
  return (
    <section className="content">
      <h2 className="section-title"> Get request</h2>
      <p>
        message - GET
      </p>
    </section>
  );
};

export  default GetExample;
