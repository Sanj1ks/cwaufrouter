import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-container">
      <h1>Blog app ahhahahahahd</h1>
      <p>Simple blog react classwork work wo</p>
      <Link to="/posts" className="btn-primary">
        View Posts
      </Link>
    </div>
  );
}

export default Home;