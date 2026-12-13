package s0601551.htw.webtech;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/items")
@CrossOrigin(origins = "*")
public class ItemController {

        private final ItemRepository repository;

        public ItemController(ItemRepository repository) {
            this.repository = repository;
        }

        @PostMapping
        @ResponseStatus(HttpStatus.CREATED)
        public Item createItem(@RequestBody Item item) {
            return repository.save(item);
        }
    }