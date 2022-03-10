<template>
  <div class="container">
    <el-card shadow="hover">
      <el-divider content-position="left">招募令技能管理</el-divider>

      <el-tag
        v-for="tag in dynamicTags"
        :key="tag.skillId"
        closable
        :disable-transitions="false"
        @close="handleClose(tag)"
      >
        {{ tag.skillName }}
      </el-tag>
      <el-input
        v-if="inputVisible"
        ref="saveTagInput"
        v-model="inputValue"
        class="input-new-tag"
        size="small"
        @keyup.enter.native="handleInputConfirm"
        @blur="handleInputConfirm"
      ></el-input>
      <el-button v-else class="button-new-tag" size="small" @click="showInput">
        + 新建技能
      </el-button>
    </el-card>
  </div>
</template>

<script>
  import { addSkill, getAllSkill } from '@/api/skill'
  import { uuid } from '@/utils/index'
  export default {
    name: 'WishWanted',
    data() {
      return {
        dynamicTags: [],
        inputVisible: false,
        inputValue: '',
      }
    },
    created() {
      this.fetchData()
    },
    methods: {
      handleClose(tag) {
        this.dynamicTags.splice(this.dynamicTags.indexOf(tag), 1)
      },

      showInput() {
        this.inputVisible = true
        this.$nextTick((_) => {
          this.$refs.saveTagInput.$refs.input.focus()
        })
      },

      handleInputConfirm() {
        let inputValue = this.inputValue
        if (inputValue) {
          this.addData(inputValue)
        }
        this.inputVisible = false
        this.inputValue = ''
      },
      async fetchData() {
        // this.listLoading = true
        const { data } = await getAllSkill()
        this.dynamicTags = data.body
        console.log(data.body)
        this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
        setTimeout(() => {
          this.listLoading = false
        }, 500)
      },
      async addData(inputValue) {
        let item = {}
        item.skillId = uuid(32)
        item.skillName = inputValue
        const { data } = await addSkill(item)
        if (data.message == '成功') {
          this.$baseNotify('创建成功', '成功', 'success', 'top-right')
          this.fetchData()
        }
        setTimeout(() => {
          this.listLoading = false
        }, 500)
      },
    },
  }
</script>

<style lang="scss" scoped>
  .el-tag + .el-tag {
    margin-left: 10px;
  }
  .button-new-tag {
    margin-left: 10px;
    height: 32px;
    line-height: 30px;
    padding-top: 0;
    padding-bottom: 0;
  }
  .input-new-tag {
    width: 90px;
    margin-left: 10px;
    vertical-align: bottom;
  }
</style>
