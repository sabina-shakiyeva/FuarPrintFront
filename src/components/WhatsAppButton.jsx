
import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './WhatsAppButton.css';



export default function WhatsAppButton(){

    return(
        <a
         href="https://wa.me/994503780060"
         target="_blank"
         rel="noopener noreferrer"
         className="whatsapp-button"
        title="Bizə WhatsApp ilə yazın"

         >
            <FaWhatsapp style={{paddingTop:'4px',paddingLeft:'10px',}} />
         </a>
    )

}