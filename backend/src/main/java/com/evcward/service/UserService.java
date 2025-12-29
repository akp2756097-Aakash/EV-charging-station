package com.evcward.service;

import com.evcward.model.User;
import java.util.List;

public interface UserService {
    User saveUser(User user);

    List<User> getAllUsers();

    User login(String email, String password);

    User loginUser(String email, String password);

}
