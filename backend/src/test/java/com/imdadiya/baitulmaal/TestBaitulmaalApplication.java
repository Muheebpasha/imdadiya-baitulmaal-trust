package com.imdadiya.baitulmaal;

import org.springframework.boot.SpringApplication;

public class TestBaitulmaalApplication {

	public static void main(String[] args) {
		SpringApplication.from(BaitulmaalApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
