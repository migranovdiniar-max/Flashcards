import React from "react";
import styled from "styled-components";

const WidgetContainer = styled.div`
    background-color: ${(props) => (props.$isDark ? '#2c3e50' : '#e8f4f8')};
    color: ${(props) => (props.$isDark ? '#ecf0f1' : '#2980b9')};
    padding: 15px 25px;
    border-radius: 12px;
    margin-bottom: 30px;
    text-align: center;
    font-weight: bold;
    font-size: 18px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;

    span {
        font-size: 24px;
        color: ${(props) => (props.$wordCount >= 5 ? '#27ae60' : '#e67e22')};
        margin: 0 8px;
    }
`;

const StatsWidget = ({count, theme}) => {
    return (
        <WidgetContainer $isDark={theme === 'dark'} $wordCount={count}>
            You have <span>{count}</span> words
        </WidgetContainer>
    );
};

export default StatsWidget;