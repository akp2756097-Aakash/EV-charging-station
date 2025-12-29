package com.evcward.service;

import com.evcward.model.Station;
import java.util.List;

public interface StationService {
    Station saveStation(Station station);

    List<Station> getAllStations();

    Station updateStation(Long id, Station station);

    void deleteStation(Long id);
}
