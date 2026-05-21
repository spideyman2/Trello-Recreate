import trello from './assets/trello.webp';
function NavBar() {
  return (
    <div>
      <div className="main-nav-div-holder">
        <a href="">
          <img src={trello} alt="" />
        </a>
        <NavBarTexts />
        <NavBarCredits />
      </div>
    </div>
  );
}
function NavBarTexts(){
    return(
        <div className='nav-bar-text'>
            <p>Featuffres</p>
            <p>Solutions</p>
            <p>Plans</p>
            <p>Pricing</p>
            <p>Resources</p>
           
        </div>
    )
}
function NavBarCredits(){
    return(
        <div className='trello-credits-div'>
                <button id='login-btn'>Login</button>
                <button>Get Trello for free</button>
               
        </div>
    )
}
export default NavBar;
