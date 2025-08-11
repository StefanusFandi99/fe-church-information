import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FullButton from "../components/Button";
import ServiceBox from "../components/elements/ServiceBox";
import '../Homepage.css';

// Assets
import HeaderImage from "../assets/header-img.png";
import QuotesIcon from "../assets/Quotes";
import Dots from "../assets/Dots";
import AddImage1 from "../assets/add/1.png";
import AddImage2 from "../assets/add/2.png";
import AddImage3 from "../assets/add/3.png";
import AddImage4 from "../assets/add/4.png";

// Styled Components
import styled from "styled-components";

export default function HomePage() {
  return (
    <>
      <Navbar />
      {/* ===== HEADER ===== */}
      <Wrapper id="home" className="container flexSpaceCenter">
        <LeftSide className="flexCenter">
          <div>
            <h1 className="extraBold font60">GSPDI Filadelfia Suro</h1>
            <HeaderP className="font13 semiBold">
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et
              dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.
            </HeaderP>
            <BtnWrapper>
              <FullButton title="Let's Explore" />
            </BtnWrapper>
          </div>
        </LeftSide>

        <RightSide>
          <ImageWrapper>
            <Img className="radius8" src={HeaderImage} alt="office" style={{ zIndex: 9 }} />
            <QuoteWrapper className="flexCenter darkBg radius8">
              <QuotesWrapper>
                <QuotesIcon />
              </QuotesWrapper>
              <div>
                <p className="font15 whiteColor">
                  <em>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque aliquam doloribus error, obcaecati odit
                    corporis fuga minima? Natus expedita modi incidunt consectetur aut odit voluptates dignissimos, sint
                    deleniti enim facilis?.
                  </em>
                </p>
                <p className="font13 orangeColor textRight" style={{ marginTop: "10px" }}>
                  Pdt. Petrus Herry
                </p>
              </div>
            </QuoteWrapper>
            <DotsWrapper>
              <Dots />
            </DotsWrapper>
          </ImageWrapper>
          <GreyDiv className="lightBg"></GreyDiv>
        </RightSide>
      </Wrapper>

      {/* ===== SERVICES ===== */}
      <ServicesWrapper id="services">
        <div className="lightBg" style={{ padding: "50px 0" }}>
          <div className="container">
          </div>
        </div>
        <div className="whiteBg" style={{ padding: "60px 0" }}>
          <div className="container">
            <HeaderInfo>
              <h1 className="font40 extraBold">Our Service</h1>
              <p className="font13">
                Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut
                <br />
                labore et dolore magna aliquyam erat, sed diam voluptua.
              </p>
            </HeaderInfo>
            <ServiceBoxRow className="flex">
              <ServiceBoxWrapper>
                <ServiceBox
                  icon="browser"
                  title="Ibadah Pondok Daud"
                  subtitle="Lorem ipsum dolor sit amet, consetetur sadipscing elitr..."
                />
              </ServiceBoxWrapper>
              <ServiceBoxWrapper>
                <ServiceBox
                  icon="browser"
                  title="Ibadah Raya"
                  subtitle="Lorem ipsum dolor sit amet, consetetur sadipscing elitr..."
                />
              </ServiceBoxWrapper>
              <ServiceBoxWrapper>
                <ServiceBox
                  icon="browser"
                  title="Ibadah Youth I'M GO"
                  subtitle="Lorem ipsum dolor sit amet, consetetur sadipscing elitr..."
                />
              </ServiceBoxWrapper>
              <ServiceBoxWrapper>
                <ServiceBox
                  icon="browser"
                  title="Miracle Kids"
                  subtitle="Lorem ipsum dolor sit amet, consetetur sadipscing elitr..."
                />
              </ServiceBoxWrapper>
              <ServiceBoxWrapper>
                <ServiceBox
                  icon="browser"
                  title="Ibadah Perempuan Filadelfia"
                  subtitle="Lorem ipsum dolor sit amet, consetetur sadipscing elitr..."
                />
                <ServiceBoxWrapper>
              </ServiceBoxWrapper>
              </ServiceBoxWrapper>
            </ServiceBoxRow>
          </div>
          <div className="lightBg">
            <div className="container">
              <Advertising className="flexSpaceCenter">
                <AddLeft>
                  <h4 className="font15 semiBold">A few words about GSPDI Filadelfia Suro</h4>
                  <h2 className="font40 extraBold">Visi</h2>
                  <p className="font12">
                    Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor...
                  </p>
                  <h2 className="font40 extraBold">Misi</h2>
                  <p className="font12">
                    Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor...
                  </p>
                  <ButtonsRow className="flexNullCenter" style={{ margin: "30px 0" }}>
                    <div style={{ width: "190px" }}>
                      <FullButton title="Contact Us" action={() => alert("clicked")} />
                    </div>
                  </ButtonsRow>
                </AddLeft>
                <AddRight>
                  <AddRightInner>
                    <div className="flexNullCenter">
                      <AddImgWrapp1 className="flexCenter">
                        <img src={AddImage1} alt="office" />
                      </AddImgWrapp1>
                      <AddImgWrapp2>
                        <img src={AddImage2} alt="office" />
                      </AddImgWrapp2>
                    </div>
                    <div className="flexNullCenter">
                      <AddImgWrapp3>
                        <img src={AddImage3} alt="office" />
                      </AddImgWrapp3>
                      <AddImgWrapp4>
                        <img src={AddImage4} alt="office" />
                      </AddImgWrapp4>
                    </div>
                  </AddRightInner>
                </AddRight>
              </Advertising>
            </div>
          </div>
        </div>
      </ServicesWrapper>
      {/* ===== FOOTER ===== */}
      {/* Footer component can be added here if needed */}
      <Footer /> 
    </>
  );
}

/* ===== Styled Components ===== */
/* Gabungan semua style dari Header dan Services */
const Wrapper = styled.section`
  padding-top: 80px;
  width: 100%;
  min-height: 840px;
  @media (max-width: 960px) {
    flex-direction: column;
  }
`;
const LeftSide = styled.div`
  width: 50%;
  height: 100%;
  @media (max-width: 960px) {
    width: 100%;
    order: 2;
    margin: 50px 0;
    text-align: center;
  }
`;
const RightSide = styled.div`
  width: 50%;
  height: 100%;
  @media (max-width: 960px) {
    width: 100%;
    order: 1;
    margin-top: 30px;
  }
`;
const HeaderP = styled.div`
  max-width: 470px;
  padding: 15px 0 50px 0;
  line-height: 1.5rem;
`;
const BtnWrapper = styled.div`
  max-width: 190px;
  @media (max-width: 960px) {
    margin: 0 auto;
  }
`;
const GreyDiv = styled.div`
  width: 30%;
  height: 700px;
  position: absolute;
  top: 0;
  right: 0;
  z-index: 0;
`;
const ImageWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  position: relative;
  z-index: 9;
`;
const Img = styled.img`
  @media (max-width: 560px) {
    width: 80%;
    height: auto;
  }
`;
const QuoteWrapper = styled.div`
  position: absolute;
  left: 0;
  bottom: 50px;
  max-width: 330px;
  padding: 30px;
  z-index: 99;
`;
const QuotesWrapper = styled.div`
  position: absolute;
  left: -20px;
  top: -10px;
`;
const DotsWrapper = styled.div`
  position: absolute;
  right: -100px;
  bottom: 100px;
  z-index: 2;
`;

/* Services */
const ServicesWrapper = styled.section`
  width: 100%;
`;
const ServiceBoxRow = styled.div`
  @media (max-width: 860px) {
    flex-direction: column;
  }
`;
const ServiceBoxWrapper = styled.div`
  width: 20%;
  margin-right: 5%;
  padding: 80px 0;
`;
const HeaderInfo = styled.div`
  @media (max-width: 860px) {
    text-align: center;
  }
`;
const Advertising = styled.div`
  padding: 100px 0;
  position: relative;
`;
const ButtonsRow = styled.div`
  @media (max-width: 860px) {
    justify-content: space-between;
  }
`;
const AddLeft = styled.div`
  width: 50%;
  p {
    max-width: 475px;
  }
`;
const AddRight = styled.div`
  width: 50%;
  position: absolute;
  top: -70px;
  right: 0;
`;
const AddRightInner = styled.div`
  width: 100%;
`;
const AddImgWrapp1 = styled.div`
  width: 48%;
  margin: 0 6% 10px 6%;
  img {
    width: 100%;
    height: auto;
    border-radius: 1rem;
  }
`;
const AddImgWrapp2 = styled.div`
  width: 30%;
  margin: 0 5% 10px 5%;
  img {
    width: 100%;
    height: auto;
    border-radius: 1rem;
  }
`;
const AddImgWrapp3 = styled.div`
  width: 20%;
  margin-left: 40%;
  img {
    width: 100%;
    height: auto;
    border-radius: 1rem;
  }
`;
const AddImgWrapp4 = styled.div`
  width: 30%;
  margin: 0 5% auto;
  img {
    width: 100%;
    height: auto;
    border-radius: 1rem;
  }
`;
