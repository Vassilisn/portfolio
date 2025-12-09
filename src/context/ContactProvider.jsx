import { useState } from "react";
import { ContactContext } from "./contact-context";


export default function ContactProvider({children}) {
    const [contactTab, setContactTab] = useState(false);

    const handleContactInfo = () => {
        setContactTab(prevState => !prevState);
    };

    return (
        <ContactContext.Provider value={{contactInfo: contactTab, handleContact: handleContactInfo}}>
            {children}
        </ContactContext.Provider>
    );
};