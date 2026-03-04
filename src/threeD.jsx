import Spline from '@splinetool/react-spline';

export function Fun() {
  // const handleClick = () => {
  //   alert('You clicked the button!');
  // };

  return (
    <div style={{ position: 'relative', width: '95vw', height: '100vh' }}>
      {/* 🎥 3D Spline Scene */}
      <Spline
        scene="https://prod.spline.design/1hQJJBXrhrqq8l1p/scene.splinecode"
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      />

      {/* 🔘 Normal HTML Button */}
      <p className='absolute top-10 w-200  p-3 text-xl text-white'>AI-powered robots use sensors, AI applications, and onboard, edge, or cloud computing to collect and analyze data in near real-time. Based on data analysis and programmed directives, AI-powered robots can perform complex tasks autonomously. Companies use AI-enabled robots for a range of applications across industries.</p>
      <h1 className='absolute top-50 w-200  p-3 text-7xl text-yellow-300'>Robi.</h1>
      <h4 className='absolute top-70 w-200  p-3 text-5xl text-white'>Have you ever seen this Robot before? </h4>

      
<button className='button1'>
<span>Explore more</span>
</button>

    </div>
  );
  // return (
  //   <>
  //   <main>
  //     <Spline className='m-0 ' scene="https://prod.spline.design/1hQJJBXrhrqq8l1p/scene.splinecode" />
  //     <button >Click Me</button>
  //   </main>
  //     </>
  // );
}
