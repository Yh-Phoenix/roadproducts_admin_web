<template>
    <div class="kybg-com">
        <table border="1" cellspacing="0px" align="center" width="700px">
            <tr>
                <td colspan="3">事件</td>
                <td colspan="3">{{ data ? data.caseDesc : '' }}</td>
                <td colspan="3">初次或补充勘查</td>
                <td colspan="3">{{ data ? data.count : '' }}</td>
            </tr>

            <tr>
                <td colspan="3">事件发生地点</td>
                <td colspan="3">{{ data ? data.faAddress : '' }}</td>
                <td colspan="3">事件发生时间</td>
                <td colspan="3">{{ data ? data.faTime : '' }}</td>
            </tr>

            <tr>
                <td colspan="3">报案单位</td>
                <td colspan="3">{{ data ? data.baUnit : '' }}</td>
                <td colspan="3">报案人</td>
                <td colspan="3">{{ data ? data.baPerson : '' }}</td>
            </tr>

            <tr>
                <td colspan="3">报案时间</td>
                <td colspan="3">{{ data ? data.baTime : '' }}</td>
                <td colspan="3">到达现场时间</td>
                <td colspan="3">{{ data ? data.ddTime : '' }}</td>
            </tr>

            <tr>
                <td colspan="3" rowspan="6">
                    <div class="col-center">
                        <span>现</span>
                        <span>场</span>
                        <span>保</span>
                        <span>护</span>
                        <span>情</span>
                        <span>况</span>
                    </div>

                </td>
                <td rowspan="3">
                    <div class="col-center">
                        <span>保护</span>
                        <span>现场</span>
                        <span>人员</span>
                    </div>
                </td>

                <td colspan="2">
                    {{ data && data.bhPersonList[0] ? data.bhPersonList[0].name : '' }}
                </td>

                <td rowspan="3">
                    <div class="col-center">
                        <span>职</span>
                        <span>业</span>
                    </div>
                </td>

                <td colspan="2">
                    {{ data && data.bhPersonList[0] ? data.bhPersonList[0].occupation : '' }}

                </td>

                <td rowspan="3">
                    <div class="col-center">
                        <span>住</span>
                        <span>址</span>
                    </div>
                </td>

                <td colspan="2">
                    {{ data && data.bhPersonList[0] ? data.bhPersonList[0].address : '' }}
                </td>
            </tr>

            <tr>

                <td colspan="2">
                    {{ data && data.bhPersonList[1] ? data.bhPersonList[1].name : '' }}
                </td>


                <td colspan="2">
                    {{ data && data.bhPersonList[1] ? data.bhPersonList[1].occupation : '' }}
                </td>

                <td colspan="2">
                    {{ data && data.bhPersonList[1] ? data.bhPersonList[1].address : '' }}
                </td>
            </tr>

            <tr>

                <td colspan="2">
                    {{ data && data.bhPersonList[2] ? data.bhPersonList[2].name : '' }}
                </td>


                <td colspan="2">
                    {{ data && data.bhPersonList[2] ? data.bhPersonList[2].occupation : '' }}
                </td>

                <td colspan="2">
                    {{ data && data.bhPersonList[2] ? data.bhPersonList[2].address : '' }}
                </td>
            </tr>

            <tr>
                <td rowspan="3">
                    <div class="col-center">
                        <span>现场</span>
                        <span>有无</span>
                        <span>变更</span>
                        <span>记录</span>
                    </div>
                </td>

                <td colspan="8" rowspan="3">
                    {{ data ? data.changeRecord : '' }}
                </td>

            </tr>

            <tr>
            </tr>
            <tr>
            </tr>

            <tr>
                <td colspan="3" rowspan="6">
                    <div class="col-center">
                        <span>勘</span>
                        <span>验</span>
                        <span>情</span>
                        <span>况</span>
                        <span>及</span>
                        <span>结</span>
                        <span>果</span>
                    </div>

                </td>

                <td colspan="9" rowspan="6">
                    {{ data ? data.record : '' }}
                </td>
            </tr>

            <tr>
            </tr>
            <tr>
            </tr>
            <tr>
            </tr>
            <tr>
            </tr>
            <tr>
            </tr>
            <tr>
                <td colspan="1" rowspan="7">
                    <div class="col-center">
                        <span>现场</span>
                        <span>勘验</span>
                        <span>组成</span>
                        <span>人员</span>
                    </div>
                </td>

                <td colspan="2">
                    姓名
                </td>
                <td colspan="4">
                    单位及职务
                </td>

                <td colspan="2">
                    分工
                </td>
                <td colspan="2">
                    签名
                </td>
            </tr>

            <tr v-for="(t, i) in 6" :key="i">
                <td colspan="2">
                    {{ data && data.kyPersonList[i] ? data.kyPersonList[i].name : '' }}
                </td>
                <td colspan="4">
                    {{ data && data.kyPersonList[i] ? data.kyPersonList[i].occupation : '' }}

                </td>

                <td colspan="2">
                    {{ data && data.kyPersonList[i] ? data.kyPersonList[i].divideWork : '' }}

                </td>
                <td colspan="2">
                    {{ data && data.kyPersonList[i] ? data.kyPersonList[i].name : '' }}

                </td>
            </tr>




        </table>

        <div class="line">
            <div class="xuxian"></div>
            <div class="text">装</div>
            <div class="dxian"></div>
            <div class="text">订</div>
            <div class="dxian"></div>
            <div class="text">线</div>
            <div class="xuxian"></div>
        </div>

        <table border="1" cellspacing="0px" align="center" width="700px">

            <tr>
                <td rowspan="2" colspan="3">
                    现场勘验时间
                </td>
                <td rowspan="2" colspan="9">
                    <div class="col-center">
                        <span>自 <span style="display: inline-block;min-width: 45px;text-align: right;"
                                v-for="s in kyStartTime" :key="s">{{ s }}</span> 起</span>
                        <span>至 <span style="display: inline-block;min-width: 45px;text-align: right;"
                                v-for="e in kyEndTime" :key="e">{{ e }}</span> 止</span>
                        <span>(该时间需于勘验笔录中勘验时间一致)</span>
                    </div>
                </td>


            </tr>
            <tr>

            </tr>
            <tr>
                <td colspan="1" rowspan="5">
                    <div class="col-center">
                        <span>当</span>
                        <span>事</span>
                        <span>人</span>
                        <span>情</span>
                        <span>况</span>
                    </div>
                </td>

                <td colspan="2" style="padding:0 8px;">
                    姓名
                </td>
                <td colspan="2">
                    性别
                </td>
                <td colspan="1">
                    年龄
                </td>

                <td colspan="3">
                    所在单位及职业
                </td>
                <td colspan="2">
                    签名
                </td>
            </tr>

            <tr v-for="i in 4" :key="(i + 1) * 10">
                <td colspan="2">
                    {{ data && data.dsrList[i-1] && data.dsrList[i-1].name ? data.dsrList[i-1].name : "" }}
                </td>

                <td colspan="2">
                    {{ data && data.dsrList[i-1] && data.dsrList[i-1].gender ? data.dsrList[i-1].gender : '' }}
                </td>
                <td colspan="1">
                    {{ data && data.dsrList[i-1] && data.dsrList[i-1].age ? data.dsrList[i-1].age : '' }}
                </td>
                <td colspan="3">
                    {{ data && data.dsrList[i-1] && data.dsrList[i-1].occupation ? data.dsrList[i-1].occupation : '' }}

                </td>
                <td colspan="2">
                    {{ data && data.dsrList[i-1] && data.dsrList[i-1].name ? data.dsrList[i-1].name : '' }}
                </td>
            </tr>



            <tr>
                <td colspan="1" rowspan="4">
                    <div class="col-center">
                        <span>见</span>
                        <span>证</span>
                        <span>人</span>
                    </div>
                </td>

                <td colspan="2">
                    {{ data && data.jzPersonList[0] ? data.jzPersonList[0].name : '' }}
                </td>

                <td colspan="2">
                    {{ data && data.jzPersonList[0] ? data.jzPersonList[0].gender : '' }}
                </td>
                <td colspan="1">
                    {{ data && data.jzPersonList[0] ? data.jzPersonList[0].age : '' }}
                </td>
                <td colspan="3">
                    {{ data && data.jzPersonList[0] ? data.jzPersonList[0].occupation : '' }}

                </td>
                <td colspan="2">
                    {{ data && data.jzPersonList[0] ? data.jzPersonList[0].name : '' }}
                </td>
            </tr>

            <tr v-for="i in 3" :key="(i + 2) * 20">
                <td colspan="2">
                    {{ data && data.jzPersonList[i] && data.jzPersonList[i].name ? data.jzPersonList[i].name : ''
                    }}
                </td>

                <td colspan="2">
                    {{ data && data.jzPersonList[i] && data.jzPersonList[i].gender ? data.jzPersonList[i].gender : '' }}
                </td>
                <td colspan="1">
                    {{ data && data.jzPersonList[i] && data.jzPersonList[i].age ? data.jzPersonList[i].age : '' }}
                </td>
                <td colspan="3">
                    {{ data && data.jzPersonList[i] && data.jzPersonList[i].occupation ? data.jzPersonList[i].occupation : '' }}

                </td>
                <td colspan="2">
                    {{ data && data.jzPersonList[i] ? data.jzPersonList[i].name : '' }}
                </td>
            </tr>


            <tr>

                <td colspan="1">备注</td>

                <td colspan="11">
                    {{ data ? data.remark : '' }}
                </td>

            </tr>



        </table>
    </div>
</template>

<script>
export default {
    props: ['data'],
    computed: {
        kyStartTime() {
            let time = ['年', '月', '日', '时', '分']
            if (this.data.kyStartTime) {
                time = [this.data.kyStartTime]

            }

            return time;
        },

        kyEndTime() {
            let time = ['年', '月', '日', '时', '分']
            if (this.data.kyEndTime) {

                time = [this.data.kyEndTime]
            }

            return time;
        },

    },
    mounted() {
        // console.log(this.data);
    },

}
</script>


<style lang="scss" scoped>
.line {
    margin: 80px 0;
    display: flex;
    justify-content: center;
    width: 100%;
    font-size: 12px;
    font-weight: bold;

    .xuxian {
        width: 140px;
        border-bottom: 2px dotted #000;
        margin-bottom: 4px;
    }

    .dxian {
        width: 60px;
        border-bottom: 2px dotted #000;
        margin-bottom: 4px;
    }

    .text {
        padding: 0 2px;
    }
}

td {
    text-align: center;
}


.col-center {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 8px 0;

    span {
        line-height: 20px;
    }
}

.kybg-com {
    width: 100%;

    table {
        margin: 20px auto;

        td {
            width: 12.33%;
            height: 65px;
        }
    }
}
</style>