import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Calendar, CheckCircle, Clock, AlertTriangle } from "lucide-react";
import { format, isBefore, isAfter, isToday } from "date-fns";

interface TaskItemProps {
  task: {
    id: string;
    title: string;
    description?: string;
    dueDate?: string;
    isCompleted: boolean;
    priority: 'high' | 'medium' | 'low';
    category: string;
  };
  onToggle: (taskId: string, completed: boolean) => void;
  isLoading?: boolean;
}

export default function TaskItem({ task, onToggle, isLoading }: TaskItemProps) {
  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDate && isBefore(dueDate, new Date()) && !task.isCompleted;
  const isDueToday = dueDate && isToday(dueDate);
  const isDueSoon = dueDate && isAfter(dueDate, new Date()) && 
    dueDate.getTime() - new Date().getTime() < 7 * 24 * 60 * 60 * 1000; // 7 days

  const getStatusColor = () => {
    if (task.isCompleted) return 'bg-green-50 border-green-200';
    if (isOverdue) return 'bg-red-50 border-red-200';
    if (isDueToday || isDueSoon) return 'bg-yellow-50 border-yellow-200';
    return 'bg-gray-50 border-gray-200';
  };

  const getStatusBadge = () => {
    if (task.isCompleted) {
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          <CheckCircle className="w-3 h-3 mr-1" />
          Complete
        </Badge>
      );
    }
    if (isOverdue) {
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          <AlertTriangle className="w-3 h-3 mr-1" />
          Overdue
        </Badge>
      );
    }
    if (isDueToday) {
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          <Clock className="w-3 h-3 mr-1" />
          Due Today
        </Badge>
      );
    }
    if (isDueSoon) {
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          <Clock className="w-3 h-3 mr-1" />
          Due Soon
        </Badge>
      );
    }
    return (
      <Badge variant="outline">
        Not Started
      </Badge>
    );
  };

  const getPriorityBadge = () => {
    const colors = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800', 
      low: 'bg-blue-100 text-blue-800'
    };

    return (
      <Badge className={`${colors[task.priority]} hover:${colors[task.priority]}`}>
        {task.priority}
      </Badge>
    );
  };

  return (
    <div className={`flex items-start p-4 rounded-lg border transition-all ${getStatusColor()}`}>
      <Checkbox
        checked={task.isCompleted}
        onCheckedChange={(checked) => onToggle(task.id, !!checked)}
        disabled={isLoading}
        className="mr-4 mt-1"
      />
      
      <div className="flex-1">
        <div className="flex items-start justify-between mb-2">
          <h4 className={`font-semibold ${
            task.isCompleted ? 'line-through text-gray-500' : 'text-gray-900'
          }`}>
            {task.title}
          </h4>
          <div className="flex gap-2 ml-4">
            {getPriorityBadge()}
            {getStatusBadge()}
          </div>
        </div>
        
        {task.description && (
          <p className={`text-sm mb-3 ${
            task.isCompleted ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {task.description}
          </p>
        )}
        
        {dueDate && (
          <div className="flex items-center text-sm text-gray-500">
            <Calendar className="w-4 h-4 mr-2" />
            <span>
              {task.isCompleted ? 'Completed' : 'Due'}: {format(dueDate, "MMM dd, yyyy")}
            </span>
            {isOverdue && !task.isCompleted && (
              <span className="ml-2 text-red-600 font-medium">
                ({Math.ceil((new Date().getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24))} days overdue)
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
