import { useState } from "react";
import { FaChevronDown, FaChevronRight } from 'react-icons/fa';

const Accordian = ({heading, data}) => {
    const [activeIndex, setActiveIndex] = useState(null);
    const handleAccordianClick = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    // styling
    const headingCss = {
        fontSize: '1.8em',
        color: '#333',
        marginTop: "30px",
        paddingBottom: "5px",
        justifyContent: "center",
        alignItems: "center"
    }
    const accordionTitle = {
        display: "flex",
        border: "1px solid #ddd",
        borderRadius: "10px",
        borderBottom: "0px",
        width: "50%",
        cursor:"pointer",
        padding:"18px",
        margin: "8px",
        textAlign: "left",
        outline:" none",
        transition:" background-color 0.3s ease",
    }
    const accordionContent = {        
        border: "1px solid #ddd",
        borderRadius: "10px",
        borderTop: "0px",
        padding: "4px 18px",
        margin: "8px",
        marginTop: "-20px",
        width: "50%",
        color:"#444",
        backgrounColor: "white",
        maxHeight: 100,
        overflow: "hidden",
        transition: "max-height 0.3s ease-out, padding 0.3s ease-out"
    }

    return (
        <div>
            <span style={headingCss}>{heading}</span>
            {data.length > 0 
                ? data.map((item, index) => {
                    const isActive = activeIndex === index;
                    return (
                        <>
                            <div style={accordionTitle} key={item.faqId} onClick={() => handleAccordianClick(index)}>
                                {item.faqTitle}                                
                                <span style={{}}>{isActive ? <FaChevronDown /> : <FaChevronRight />}</span>
                            </div>
                            <div style={accordionContent}>{isActive && <div>{item.faqContent}</div>}</div>
                        </>
                        );
                    })
                    : <div>No Data Available</div>
                }                     
        </div>    
    );
}

export default Accordian;