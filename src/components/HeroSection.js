import React from 'react';
import styled from 'styled-components';
import Spline from '@splinetool/react-spline';

const HeroContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 50px;
  background-color: #282c34;
  color: white;
  height: 60vh;
`;

const TextContainer = styled.div`
  max-width: 600px;
  height: 60vh;
`;

const SplineWrapper = styled.div`
  flex: 1 1 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-width: 300px;

  @media (max-width: 768px) {
    display: none; /* hide the 3D model on small screens for better layout */
  }
`;

const Heading = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 20px;
`;

const SubHeading = styled.p`
  font-size: 1.5rem;
`;

//<ThreeDModel />
const HeroSection = () => {
  return (
  <div>
    <HeroContainer>
      <TextContainer>
        <Heading>EcoIcecream</Heading>
        <SubHeading>Explore the world of taste with us!</SubHeading>
      </TextContainer>

      <SplineWrapper>
        <Spline scene="https://prod.spline.design/UWoeqiir20o49Dah/scene.splinecode" style={{ width: '100%', height: '100%' }} />
      </SplineWrapper>
    </HeroContainer>
  </div>
  );
};

export default HeroSection;
