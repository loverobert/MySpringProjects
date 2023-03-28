package com.example.demogradle;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MyHelloController {
    
    @RequestMapping("/hello")
    public String myFunction(){
        return "Succed call";
    }   
}
