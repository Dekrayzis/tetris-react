import styled from 'styled-components';

export const StyledTetrisWrapper = styled.div`
  width: 100vw;
  height: 100vh;
  background-color: #000000b5;
  background-size: cover;
  overflow: hidden;
  outline: 0;
`;

export const StyledTetris = styled.div`
  display: flex;
  align-items: flex-start;
  padding: 40px;
  margin: 0 auto;
  max-width: 1600px;  
`;

// The board is 25vw wide and centred, so its edges sit 12.5vw either side of
// the middle. The columns stand 30px outside those edges, so they clear the
// board at any window width (and land where they always did at 1920px). Each
// is at most as wide as the gap between the board's edge and the window's
// (37.5vw less those 30px), so a narrow window doesn't push it off-screen.
export const LeftColumn = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: min(240px, calc(37.5vw - 30px));
  display: block;
  padding: 0 min(20px, 2vw);
  position: absolute;
  bottom: 12%;
  right: calc(50% + 12.5vw + 30px);
`;

export const RightColumn = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: min(240px, calc(37.5vw - 30px));
  display: block;
  padding: 0 min(20px, 2vw);
  position: absolute;
  bottom: 16%;
  left: calc(50% + 12.5vw + 30px);
`;