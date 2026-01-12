import React from 'react';
import Container from './Container';

const Footer = () => {
    return (      
            <footer className="bg-black text-gray-300 px-8 py-12">
                <Container>
                     <div className="grid md:grid-cols-5 gap-5">
                    <div>
                        <h3 className="text-white font-semibold mb-2">PH-Assignment System</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit deleniti inventore,
                             libero, eligendi vero consequuntur qui numquam, neque et magnam aut praesentium sequi. 
                            Eveniet assumenda corporis aut dolore reprehenderit repellat?</p>
                    </div>
                </div>
                </Container>
               

            </footer>
        
    );
};

export default Footer;