import './App.css';


function App() {
  return (
    <div className="main-container">
      <TopRow firstName="Zoe" lastName="Pascua" />
      <MiddleRow />
      <BottomRow firstText="C-PCIT9" secondText="IT3A" />
    </div>
  );
}


function TopRow(props) {
  return (
    <div className="top-row">
      <TopLeft />
      <TopCenter firstName={props.firstName} lastName={props.lastName} />
      <TopRight />
    </div>
  );
}


function MiddleRow() {
  return (
    <div className="middle-row">
      <MiddleLeft />
      <MiddleRight />
    </div>
  );
}


function BottomRow(props) {
  return (
    <div className="bottom-row">
      <BottomLeft />
      <BottomCenter firstText={props.firstText} secondText={props.secondText} />
      <BottomRight />
    </div>
  );
}


function TopLeft() {
  return <div className="top-left"></div>;
}


function TopCenter(props) {
  return (
    <div className="top-center">
      <TopCenterBox name={props.firstName} />
      <TopCenterBox name={props.lastName} />
    </div>
  );
}


function TopRight() {
  return <div className="top-right"></div>;
}


function TopCenterBox(props) {
  return <div className="top-center-box">{props.name}</div>;
}


function MiddleLeft() {
  return <div className="middle-left"></div>;
}


function MiddleRight() {
  return (
    <div className="middle-right">
      <MiddleRightBoxUp />
      <MiddleRightBoxDown />
    </div>
  );
}


function MiddleRightBoxUp() {
  return <div className="middle-right-box-up"></div>;
}


function MiddleRightBoxDown() {
  return <div className="middle-right-box-down"></div>;
}


function BottomLeft() {
  return <div className="bottom-left"></div>;
}


function BottomCenter(props) {
  return (
    <div className="bottom-center">
      <BottomCenterBox text={props.firstText} />
      <BottomCenterBox text={props.secondText} />
    </div>
  );
}


function BottomRight() {
  return <div className="bottom-right"></div>;
}


function BottomCenterBox(props) {
  return <div className="bottom-center-box">{props.text}</div>;
}


export default App;



