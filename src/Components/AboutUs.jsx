export const AboutUs = () => {
  return (
    <>
      <div className="-text-gray-600 body-font w-[80%] mx-auto mt-[100px]">
        <div className="px-[16px]">
          <h2 className="title-font sm:text-4xl text-3xl mb-4 font- medium text-gray-800 mt-8">
            Driving the force of
            <span className="text-[#fbc531]">assortment</span>
          </h2>
          <p className="mb-8 leading-related text-[20px]">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cum vitae
            facere repellendus eaque esse a quod numquam nisi eaque praesentium,
            voluptatum eligendi at quaerat fugiat inventore quas mollitia?
            Cumque quae nisi eaque praesentium, voluptatum eligendi at quaerat
            fugiat? Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Laudantium harum corrupti recusandae culpa
          </p>
        </div>
        <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
          <div className="lg:flex grow md:w 1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <h2 className="title-font sm:text 4xl text-3xl mb-4 font-medium text-gray-700">
              Who we are
            </h2>
            <p className="mb-8 leading-relaxed">
              Founded in 2008, Zomato has transformed the way millions of people
              discover and enjoy food. What began as a simple search and
              discovery platform has grown into a comprehensive food-tech
              ecosystem that connects consumers, restaurants, and delivery
              partners across India. At its core, Zomato is driven by a singular
              mission: Better food for more people. Through innovative
              technology, deep local insights, and a relentless focus on
              customer experience, Zomato is reshaping the food landscape one
              meal at a time.
            </p>
          </div>
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
            <img
              className="object-cover object-center rounded"
              src="https://b.zmtcdn.com/data/o2_assets/7abf59f4c0cbafa0bf3f2bbac1f25b731745512809.png "
              alt=""
              style={{ height: "250px", width: "550px" }}
            />
          </div>
        </div>
      </div>
    </>
  );
};
