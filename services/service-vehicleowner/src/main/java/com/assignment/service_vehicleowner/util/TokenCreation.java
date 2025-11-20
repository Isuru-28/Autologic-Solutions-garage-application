package com.assignment.service_vehicleowner.util;

import com.assignment.service_vehicleowner.config.SecurityConfig;
import com.nimbusds.jose.jwk.source.ImmutableSecret;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class TokenCreation {

    @Value("${security.jwt.secret-key}")
    private String JwtSecretKey;

    @Value("${security.jwt.issuer}")
    private String JwtIssuer;

    @Autowired
    private SecurityConfig securityConfig;

    public String createJwtToken(String email, String role) {
        Instant now = Instant.now();

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer(JwtIssuer)
                .issuedAt(now)
                .expiresAt(now.plusSeconds(24*60*60))
                .subject(email)
                .claim("roles", List.of(role))
                .build();

        var encoder = new NimbusJwtEncoder(new ImmutableSecret<>(JwtSecretKey.getBytes()));
        var params = JwtEncoderParameters.from(
                JwsHeader.with(MacAlgorithm.HS256).build(),
                claims
        );
        return encoder.encode(params).getTokenValue();
    }

    public boolean validateCusJwtToken(String token) {
        try {
            securityConfig.jwtDecoder().decode(token);
            return true;
        }
        catch (Exception e) {
            return false;
        }
    }
}
