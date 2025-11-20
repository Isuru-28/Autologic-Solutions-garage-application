package com.assignment.service_garageowner.util;

import com.assignment.service_garageowner.config.SecurityConfig;
import com.nimbusds.jose.jwk.source.ImmutableSecret;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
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

    public boolean validateSmJwtToken(String token) {
        try {
            securityConfig.jwtDecoder().decode(token);
            return true;
        }
        catch (Exception e) {
            return false;
        }
    }

}