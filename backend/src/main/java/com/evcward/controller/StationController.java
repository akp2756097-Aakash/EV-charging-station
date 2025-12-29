package com.evcward.controller;

import com.evcward.model.Station;
import com.evcward.service.StationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stations")
@CrossOrigin(origins = "*")
public class StationController {

    private final StationService stationService;

    public StationController(StationService stationService) {
        this.stationService = stationService;
    }

    @GetMapping
    public List<Station> getAll() {
        return stationService.getAllStations();
    }

    @GetMapping("/{id}")
    public Station getById(@PathVariable Long id) {
        return stationService.getAllStations()
                .stream()
                .filter(s -> s.getId().equals(id))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Station not found"));
    }

    @GetMapping("/city/{city}")
    public List<Station> getByCity(@PathVariable String city) {
        return stationService.getAllStations()
                .stream()
                .filter(s -> s.getLocation().equalsIgnoreCase(city))
                .toList();
    }

    @PostMapping
    public Station create(@RequestBody Station station) {
        return stationService.saveStation(station);
    }

    @PutMapping("/{id}")
    public Station updateStation(@PathVariable Long id, @RequestBody Station station) {
        return stationService.updateStation(id, station);
    }

    @DeleteMapping("/{id}")
    public String deleteStation(@PathVariable Long id) {
        stationService.deleteStation(id);
        return "Station deleted successfully!";
    }
}
