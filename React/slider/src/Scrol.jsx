import React, { useRef, useEffect } from 'react';

const ScrollComponent = () => {
  const scrollRef = useRef(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      console.log(`Scrolled to ${scrollRef.current.scrollTop}`);
    }
  };

  useEffect(() => {
    const scrollElement = scrollRef.current;
    scrollElement.addEventListener('scroll', handleScroll);
    return () => {
      scrollElement.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      ref={scrollRef}
      style={{ overflowY: 'scroll', height: '300px', border: '1px solid black' }}
    >
      <div 
      className=' flex flex-col  align-center gap-5 '
      style={{ height: '1000px' }}>

        <img className='w-50'
        src="https://m.media-amazon.com/images/I/81-oCuJXltL.jpg" alt="" />
        <img className='w-50'
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIUzP-CbV6lMz0feJoPh1aeN5zB_iRm00_hA&s" alt="" />
        <img className='w-50'
        src="https://cdn.pixabay.com/photo/2018/01/17/18/43/book-3088775_1280.jpg" alt="" />
      </div>
       
    </div>
  );
};

export default ScrollComponent;
