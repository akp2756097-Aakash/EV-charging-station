package com.evcward.service;

import com.evcward.model.Appointment;

import java.util.List;

public interface AppointmentService {

    Appointment create(Appointment appointment);

    List<Appointment> getAll();

    Appointment updateStatus(Long id, String status);

    void delete(Long id);
}
