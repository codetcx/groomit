import Calendar from "@/components/calendar";
import Pagination from "@/components/pagination";
import SvgIcon from "@/components/svg-icon";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import CheckBox from "@/components/ui/checkbox";
import Field from "@/components/ui/field";
import IconButton from "@/components/ui/icon-button";
import Input from "@/components/ui/input";
import Radio from "@/components/ui/radio";
import Select from "@/components/ui/select";
import Switch from "@/components/ui/switch";
import TextArea from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogFooter, DialogHeader } from "@/components/dialog";

export default function ExampleUI() {

    return (
        <section className="bg-shadow py-20">
            <div className="flex flex-col gap-4 items-start justify-start page">
                <div className="flex items-center gap-3">
                    <Badge>Hello</Badge>
                    <Badge variant="secondary">Hello</Badge>
                    <Badge variant="invalid">Hello</Badge>
                    <Badge variant="outline">Hello</Badge>
                </div>
                <div className="flex items-center gap-3">
                    <Button rounded>Hello</Button>
                    <Button variant="outline">Hello</Button>
                    <Button variant="secondary">Hello</Button>
                    <Button variant="ghost" size="sm">Hello</Button>
                </div>
                <CheckBox
                    label="Hello"
                />
                <Field label="LABEL" description="This is description">
                    <Input placeholder="Input" />
                </Field>
                <IconButton>
                    <SvgIcon name="icon-light" />
                </IconButton>
                <Radio label="Hello" />
                <Select
                    options={[
                        { name: 'hello', value: 1 },
                        { name: 'hello world', value: 2 }
                    ]}
                />
                <Switch />
                <TextArea placeholder="Textarea" />
                <Calendar />
                <Dialog render={
                    <Button>DIALOG</Button>
                }>
                    <DialogHeader title="DIALOG" description="This is description" />
                    <DialogContent>
                        Hello
                    </DialogContent>
                    <DialogFooter showCloseButton closeText="Cancel">
                        <Button>Confirm</Button>
                    </DialogFooter>
                </Dialog>
                <Pagination
                    total={100}
                    pageSize={20}
                    page={1}

                />
            </div>
        </section>
    );
}