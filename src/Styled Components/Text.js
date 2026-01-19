import styled from "styled-components";

const Text = styled.p`
    background-color: ${props => props.theme.background};
    color: ${props => props.theme.color};
    padding: 10px;
    border-radius: 5px;
`;
export default Text;