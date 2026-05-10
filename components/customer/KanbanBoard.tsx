'use client';

import { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  closestCorners,
  useDraggable,
  useDroppable,
} from '@dnd-kit/core';
import { Customer, WorkflowStage } from '@/types/customer';
import { KanbanColumn } from './KanbanColumn';
import { CustomerCard } from './CustomerCard';

interface KanbanBoardProps {
  customers: Customer[];
  onStageChange: (customerId: string, newStage: WorkflowStage) => void;
  onCustomerClick: (customer: Customer) => void;
}

const stages: WorkflowStage[] = [
  'intake',
  'assessment',
  'consultation',
  'school_app',
  'visa_docs',
  'post_visa',
  'enrollment_success',
];

function DraggableCustomerCard({ customer }: { customer: Customer }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: customer.id,
  });

  return (
    <div ref={setNodeRef} {...attributes} {...listeners}>
      <CustomerCard customer={customer} isDragging={isDragging} />
    </div>
  );
}

function DroppableColumn({ stage, children, count }: { stage: WorkflowStage; children: React.ReactNode; count: number }) {
  const { setNodeRef } = useDroppable({
    id: stage,
  });

  return (
    <div ref={setNodeRef}>
      <KanbanColumn stage={stage} count={count}>
        {children}
      </KanbanColumn>
    </div>
  );
}

export function KanbanBoard({ customers, onStageChange, onCustomerClick }: KanbanBoardProps) {
  const [activeCustomer, setActiveCustomer] = useState<Customer | null>(null);
  const [dragStartTime, setDragStartTime] = useState<number>(0);

  const handleDragStart = (event: DragStartEvent) => {
    const customer = customers.find((c) => c.id === event.active.id);
    setActiveCustomer(customer || null);
    setDragStartTime(Date.now());
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const dragDuration = Date.now() - dragStartTime;

    // If drag lasted less than 200ms and no column change, treat as click
    if (dragDuration < 200 && (!over || over.id === activeCustomer?.currentStage)) {
      const customer = customers.find((c) => c.id === active.id);
      if (customer) {
        console.log('Quick tap detected - navigating to:', customer.name);
        onCustomerClick(customer);
      }
    } else if (over && over.id !== active.id) {
      // Real drag - update stage
      const newStage = over.id as WorkflowStage;
      onStageChange(active.id as string, newStage);
    }

    setActiveCustomer(null);
  };

  const getCustomersByStage = (stage: WorkflowStage) => {
    return customers.filter((c) => c.currentStage === stage);
  };

  return (
    <DndContext
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4">
        {stages.map((stage) => {
          const stageCustomers = getCustomersByStage(stage);

          return (
            <DroppableColumn key={stage} stage={stage} count={stageCustomers.length}>
              {stageCustomers.map((customer) => (
                <DraggableCustomerCard
                  key={customer.id}
                  customer={customer}
                />
              ))}

              {stageCustomers.length === 0 && (
                <div className="text-center py-8 text-gray-400 dark:text-gray-600 text-sm">
                  Chưa có khách hàng
                </div>
              )}
            </DroppableColumn>
          );
        })}
      </div>

      <DragOverlay>
        {activeCustomer && <CustomerCard customer={activeCustomer} isDragging />}
      </DragOverlay>
    </DndContext>
  );
}
