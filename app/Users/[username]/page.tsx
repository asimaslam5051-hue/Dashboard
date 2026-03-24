import CardList from "@/components/CardList";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";
import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import EditUser from "@/components/EditUser";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AppLineChart from "@/components/AppLineChart";



const SingleUserspage =()=>{
    return(
      <div className ="">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/Users">Users</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>JohnDoe</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        {/*Container*/}
        <div className="mt-4 flex flex-col xl:flex-row gap-8">
            {/*LEFT*/}
            <div className="w-full xl:w-1/3 space-y-6">
             {/*USER BUDGE CONTAINER*/}
             <div className="bg-primary-foreground p-4 rounded-lg">
                <h1 className="text-xl font-semibold">User Badge</h1>
                 <div className="flex gap-4 mt-4">
                    <HoverCard>
                      <HoverCardTrigger>
                        <BadgeCheck size={36} className="rounded-full bg-blue-500/30 border-0 border-blue-500/30 p-2"/>
                      </HoverCardTrigger>
                      <HoverCardContent>
                        <h1 className="font-semibold mb-2">verified User</h1>
                        <p className="text-sm text-muted-foreground">This user has been verified from admin.</p>
                      </HoverCardContent>
                    </HoverCard>
                     <HoverCard>
                      <HoverCardTrigger>
                        <Shield size={36} className="rounded-full bg-green-800/30 border-0 border-green-800/50 p-2"/>
                      </HoverCardTrigger>
                      <HoverCardContent>
                        <h1 className="font-semibold mb-2">Admin</h1>
                        <p className="text-sm text-muted-foreground">Admin Users have access to all features and can manage users.</p>
                      </HoverCardContent>
                    </HoverCard>
                    <HoverCard>
                      <HoverCardTrigger>
                        <Candy size={36} className="rounded-full bg-yellow-500/30 border-0 border-yellow-500/50 p-2"/>
                      </HoverCardTrigger>
                      <HoverCardContent>
                        <h1 className="font-semibold mb-2">Awarded</h1>
                        <p className="text-sm text-muted-foreground">This users have been awarded for their contribution. </p>
                      </HoverCardContent>
                    </HoverCard>
                    <HoverCard>
                      <HoverCardTrigger>
                        <Citrus size={36} className="rounded-full bg-orange-500/30 border-0 border-orange-500/50 p-2"/>
                      </HoverCardTrigger>
                      <HoverCardContent>
                        <h1 className="font-semibold mb-2">Popular</h1>
                        <p className="text-sm text-muted-foreground">This user has been popular in the community.</p>
                      </HoverCardContent>
                    </HoverCard>
                 </div>
             </div>
             {/*INFORMATIN CONTAINER*/}
             <div className="bg-primary-foreground p-4 rounded-lg">
                <div className="flex items-center justify-between">
                 <h1 className="text-xl font-semibold">User information</h1>
                 <Sheet>
                    <SheetTrigger asChild>
                        <Button>Edit User</Button>
                    </SheetTrigger>
                    <EditUser />
                    
                 </Sheet>
                </div> 
                <div className="space-y-4 mt-4">
                  <div className="flex flex-col gap-2 mb-8">
                    <p className="text-sm text-muted-foreground">profile completion</p> 
                    <Progress value={66} />
                    <div className="flex items-center gap-2">
                       <span className="font-bold">Username:</span>
                       <span>joen.doe</span>
                    </div>
                     <div className="flex items-center gap-2">
                       <span className="font-bold">Email:</span>
                       <span>joen.doe@gmail.com</span>
                    </div>
                     <div className="flex items-center gap-2">
                       <span className="font-bold">phone:</span>
                       <span>+1 234 5678</span>
                    </div>
                     <div className="flex items-center gap-2">
                       <span className="font-bold">Location:</span>
                       <span>New York NY</span>
                    </div>
                     <div className="flex items-center gap-2">
                       <span className="font-bold">Role:</span>
                       <Badge>Admin</Badge>
                     </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">Join on 2025.02.01</p>
                </div>  
             </div>
             {/*CARD LIST CONTAINER*/}
             <div className="bg-primary-foreground p-4 rounded-lg">
                <CardList title="Recent Transection"/>
             </div>
            </div>
             {/*Right*/}
             <div className="w-full xl:w-2/3 space-y-6">
               {/* USER CARD  CONTAINER*/}
             <div className="bg-primary-foreground p-4 rounded-lg">
                <div className=" flex items-center gap-2">
                    <Avatar className="size-12">
                        <AvatarImage src='https:///avatars.githubusercontent.com/u/1486366'/>
                    </Avatar>
                    <h1 className="text-xl font-semibold">John Doe</h1>
                </div>
                <p className="text-sm text-muted-foreground">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vel
                    voluptas distinctio ab ipsa commodi fugiat labore quos veritatis
                    cum corrupti sed repudiandae ipsum, harum recusandae ratione ipsam
                    in, quis quia.
                </p>
             </div>
                {/*CHART  CONTAINER*/}
                <div className="bg-primary-foreground p-4 rounded-lg">
                    <h1 className="texxt-xl font-semibold">User Activity</h1>
                 <AppLineChart/>
                </div>
             </div>
        </div>
      </div>
    )
}
export default SingleUserspage