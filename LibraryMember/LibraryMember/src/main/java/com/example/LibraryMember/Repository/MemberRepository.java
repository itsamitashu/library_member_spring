package com.example.LibraryMember.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.LibraryMember.Model.Member;

public interface MemberRepository extends JpaRepository<Member, Integer> {
}
