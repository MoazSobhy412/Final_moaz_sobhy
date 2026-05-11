import { Container, Row, Col } from "react-bootstrap";
import logo from "../assets/photo3.jpeg";
import navIcon1 from "../assets/photo3.jpeg";
import navIcon2 from "../assets/photox.jpeg";
import navIcon3 from "../assets/photo2.jpeg";
export const Footer = () => {
 return (
 <footer className="footer">
 <Container>
 <Row className="align-items-center">

 <Col size={12} sm={6}>
 <img src={logo} alt="Logo" />
 </Col>
 <Col size={12} sm={6} className="text-center text-sm-end">
 <div className="social-icon">
 <a href="https://www.facebook.com/?locale=ar_AR"><img src={navIcon1} alt="facebook" /></a>
 <a href="https://www.instagram.com/?hl=ar"><img src={navIcon2} alt="instagram" /></a>
 <a href="https://www.linkedin.com/login/ar"><img src={navIcon3} alt="linkedin" /></a>
 </div>
 <p>Copyright 2026. All Rights Reserved</p>
 </Col>
 </Row>
 </Container>
 </footer>
 )
}