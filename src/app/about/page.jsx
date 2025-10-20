import Image from "next/image";

const AboutPage = () => {
  return (
    <section className="content">
      <h2 className="section-title"> About </h2>
      <p>
        Next.js - это современный React-фреймворк, который позволяет создавать быстрые,
        масштабируемые и SEO-дружественные приложения.
      </p>
      <Image src="/pic1.jpg" alt="Dodge" width="400" height="200" priority/>
      <br />
      <br />
      <Image src="https://webcademy.ru/blog/wp-content/uploads/2023/07/Travel-X-Cover-870x400.jpg" alt="" width="435" height="200"/>
    </section>
  );
};

export default AboutPage;
