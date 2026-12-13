package s0601551.htw.webtech;

import jakarta.persistence.*;

    @Entity
    public class Item {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;
        private String title;

        public Item() {}
        public Item(String title) { this.title = title; }

        public Long getId() { return id; }
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
    }

