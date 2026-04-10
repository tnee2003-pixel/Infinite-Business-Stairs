import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import HUD from './HUD';
import Stairs from './Stairs';
import Character from './Character';
import LevelMilestones from './LevelMilestones';
import DialogBox from './DialogBox';
import Modal from './Modal';

const STAIR_W = 100;
const STAIR_H = 60;
const MAX_STAIRS = 45;

export default function GameArea() {
  const [currentStair, setCurrentStair] = useState(0);
  const [showDialog, setShowDialog] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [dialogContent, setDialogContent] = useState({
    title: "Level 0: Start / Lobby",
    content: "비즈니스를 위해 태어난 남자, [최승현]의 세계에 오신 것을 환영합니다.\n(방향키 또는 터치로 이동하세요)",
    action: "START"
  });

  // Pre-generate a random zigzag path
  const pathData = useMemo(() => {
    const p = [{ x: 0, y: 0, dir: 1 }];
    let cx = 0;
    let cy = 0;
    for (let i = 1; i <= MAX_STAIRS; i++) {
        // to prevent going too far in one direction, occasionally force the opposite
        const randomDir = Math.random() < 0.5 ? 1 : -1;
        cx += randomDir * STAIR_W;
        cy -= STAIR_H;
        p.push({ x: cx, y: cy, dir: randomDir });
    }
    return p;
  }, []);

  const handleJump = useCallback((direction) => {
    if (showDialog || showModal) return;
    if (currentStair < MAX_STAIRS) {
      const nextDir = pathData[currentStair + 1].dir;
      if (direction === nextDir) {
        setCurrentStair(prev => prev + 1);
      } else {
        // Wrong direction - simple screen shake or buzz could be added here
      }
    }
  }, [showDialog, showModal, currentStair, pathData]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        handleJump(1);
      } else if (e.key === 'ArrowLeft') {
        handleJump(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleJump]);

  useEffect(() => {
    if (currentStair === 10) {
      setDialogContent({
        title: "Level 1: 이력사항",
        content: "- DDC 거주(만 3세)\n- 지행초등학교 졸업(2016)\n- 생연중학교 졸업(2019)\n- 동두천외고 졸업(2022)\n- 성균관대 경영학과 입학(2022)\n- 해군 병장 만기 전역(2025)\n- 성균관대 경영학과 복학(2026)",
        action: "CONTINUE"
      });
      setShowDialog(true);
    } else if (currentStair === 20) {
      setDialogContent({
        title: "Level 2: 경험주의자 & 네트워킹 마스터",
        content: "학생회 사무총괄, 미시간대 어학연수, 멘토링 활동. 배 타보고 싶어서 해군 복무 등.\n2년간의 행정 실무 및 총동문회 회계 업무 숙달.",
        action: "CONTINUE",
        effects: ['사무 숙달', '회계 스킬', '멀미 면역']
      });
      setShowDialog(true);
    } else if (currentStair === 30) {
      setDialogContent({
        title: "Stage 3: 비즈니스 분석가 & 파워N",
        content: "산업/시장/기업 분석 마스터.\n데모데이 및 ComeUp 참관(스타트업 분석).\n소비자 경험 중심 탐구.\n'Make' 이용 학교 공지 뉴스레터 봇 구축.",
        action: "CONTINUE",
        debuff: "디버프 발동: 실행력 부족 이슈 발생! 이를 극복할 파트너를 찾습니다."
      });
      setShowDialog(true);
    } else if (currentStair === 40) {
      setDialogContent({
        title: "Final Stage: 비즈니스 마스터의 철학",
        content: "1. 하나의 공통된 목표를 향한 '원팀'\n2. 비즈니스의 시작은 도움이다.\n3. 소비자 이해는 밖에서 문제를 찾는 것이다.",
        action: "READ MORE"
      });
      setShowDialog(true);
    }
  }, [currentStair]);

  // Adjust camera offset to keep character roughly centered based on viewport
  const currentPos = pathData[currentStair];
  const cameraX = -currentPos.x + (window.innerWidth / 2) - 50;
  const cameraY = -currentPos.y + (window.innerHeight / 2) - 150;

  return (
    <div className="w-full h-full relative">
      <HUD currentStair={currentStair} onJump={(dir) => handleJump(dir)} />

      <motion.div 
        className="absolute"
        animate={{ x: cameraX, y: cameraY }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
      >
        <Stairs pathData={pathData} stepW={STAIR_W} stepH={STAIR_H} />
        <LevelMilestones pathData={pathData} stepW={STAIR_W} stepH={STAIR_H} />
        <Character currentStair={currentStair} pathData={pathData} stepW={STAIR_W} stepH={STAIR_H} effects={dialogContent.effects} />
      </motion.div>

      {showDialog && (
        <DialogBox 
          content={dialogContent} 
          onClose={() => {
            setShowDialog(false);
            if (dialogContent.action === "READ MORE") {
              setShowModal(true);
            }
          }} 
        />
      )}

      {showModal && (
        <Modal onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
