package com.assignment.service_vehicleowner.config.grpc;

import com.assignment.service_vehicleowner.util.TokenCreation;
import io.grpc.Context;
import io.grpc.Contexts;
import io.grpc.Metadata;
import io.grpc.ServerCall;
import io.grpc.ServerCallHandler;
import io.grpc.ServerInterceptor;
import io.grpc.Status;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Component;

import java.util.Collection;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class AuthServerInterceptor implements ServerInterceptor {

    @Autowired
    private TokenCreation tokenCreation;

    @Autowired
    private JwtDecoder JwtDecoder;

    @Override
    public <ReqT, RespT> ServerCall.Listener<ReqT> interceptCall(
            ServerCall<ReqT, RespT> call, Metadata headers, ServerCallHandler<ReqT, RespT> next) {
        String token = headers.get(Metadata.Key.of("Authorization", Metadata.ASCII_STRING_MARSHALLER));

        if (token == null || !token.startsWith("Bearer ")) {
            call.close(Status.UNAUTHENTICATED.withDescription("Authorization token is missing or invalid"), headers);
            return new ServerCall.Listener<>() {};
        }

        token = token.substring(7);
        if (!tokenCreation.validateCusJwtToken(token)) {
            call.close(Status.UNAUTHENTICATED.withDescription("Authorization token is invalid"), headers);
            return new ServerCall.Listener<>() {};
        }

        Jwt jwt = JwtDecoder.decode(token);
        Collection<? extends GrantedAuthority> authorities = extractAuthorities(jwt);

        JwtAuthenticationToken jwtAuthenticationToken = new JwtAuthenticationToken(jwt, authorities);
        SecurityContext context = (SecurityContext) SecurityContextHolder.createEmptyContext();
        context.setAuthentication(jwtAuthenticationToken);

        SecurityContextHolder.setContext(context);

        return Contexts.interceptCall(Context.current(), call, headers, next);
    }

    private Collection<? extends GrantedAuthority> extractAuthorities(Jwt jwt) {
        List<String> roles = jwt.getClaim("roles");
        if (roles == null || roles.isEmpty()) {
            return List.of();
        }
        return roles.stream()
                .map(SimpleGrantedAuthority::new)
                .collect(Collectors.toList());
    }
}
